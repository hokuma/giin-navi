import { NextRequest, NextResponse } from 'next/server';
import { politicians } from '@/data/politicians';
import { Category } from '@/lib/classify';
import { openai } from '@/lib/openai-client';

export interface MatchResult {
  politicianId: string;
  name: string;
  groupOrParty: string;
  score: number;
  reasons: string[];
  suggestedMessage: string;
  links: {
    label: string;
    url: string;
  }[];
}

export interface MatchResponse {
  query: string;
  categories: Category[];
  results: MatchResult[];
}

/**
 * マッチングAPI（OpenAI Responses API版）
 * POST /api/match
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { query } = body;

    // Input validation
    if (!query || typeof query !== 'string') {
      return NextResponse.json({ error: '入力が必要です' }, { status: 400 });
    }

    if (query.trim().length === 0) {
      return NextResponse.json({ error: '困りごとを入力してください' }, { status: 400 });
    }

    console.log('🔍 Matching request:', { query, timestamp: new Date().toISOString() });

    // Build system prompt with politician database
    const systemPrompt = buildSystemPrompt(politicians);

    // Call OpenAI Responses API with MCP server
    const response = await openai.responses.create({
      model: 'gpt-4o', // Responses APIはgpt-4o以降をサポート
      tools: [
        {
          type: 'mcp',
          server_url: process.env.MCP_SERVER_URL || 'http://localhost:3001/mcp',
          server_label: 'kashiwa_gikai',
          require_approval: 'never', // 自動承認（本番環境では慎重に検討）
        },
      ],
      input: [
        {
          type: 'message',
          role: 'system',
          content: [{ type: 'input_text', text: systemPrompt }],
        },
        {
          type: 'message',
          role: 'user',
          content: [
            {
              type: 'input_text',
              text: `以下の困りごとに最適な柏市議会議員を推薦してください:\n\n【困りごと】\n${query}\n\n議事録検索ツールを使用して、各議員の実績を調査してください。`,
            },
          ],
        },
      ],
    });

    console.log('🤖 OpenAI Responses API response:', {
      model: 'gpt-4o',
      outputItems: response.output?.length || 0,
    });

    // Debug: Log all output items
    console.log('📄 Response output items:');
    response.output?.forEach((item, index: number) => {
      console.log(`  [${index + 1}] Type: ${item.type}`);
      if (item.type === 'mcp_list_tools') {
        console.log(`      Tools: ${item.tools?.map((t) => t.name).join(', ')}`);
      } else if (item.type === 'mcp_call') {
        console.log(`      Tool: ${item.name}`);
        console.log(`      Arguments: ${item.arguments?.substring(0, 100)}...`);
        console.log(`      Output: ${item.output?.substring(0, 100)}...`);
      } else if (item.type === 'message' && item.role === 'assistant') {
        const textContent = item.content?.[0];
        if (textContent && 'text' in textContent) {
          console.log(`      Content length: ${textContent.text?.length || 0}`);
        }
      }
    });

    // Extract final assistant message
    const outputText = response.output_text || '';
    console.log('🤖 AI output text:', outputText.substring(0, 500));

    // Parse AI response
    const aiResponse = parseAIResponse(outputText);

    if (!aiResponse || !aiResponse.politicians || aiResponse.politicians.length === 0) {
      console.warn('⚠️ AI returned no matches - using fallback');
      return fallbackMatching(query);
    }

    // Debug: Log AI parsed response
    console.log('📊 AI parsed response:');
    console.log('  Categories:', aiResponse.categories);
    console.log('  Politicians:');
    aiResponse.politicians.forEach((pol, index) => {
      console.log(`    [${index + 1}] Name: ${pol.politicianName || pol.politicianId} (score: ${pol.score})`);
      console.log(`        Reasons: ${pol.reasons?.slice(0, 2).join('; ')}...`);
    });

    // Build final response
    const matchResults: MatchResult[] = aiResponse.politicians
      .slice(0, 5)
      .map((aiPol) => {
        // Find politician by name or ID
        let politician = null;

        if (aiPol.politicianName) {
          // Remove party/group name if included (e.g., "山田 太郎（〇〇会）" -> "山田 太郎")
          const cleanName = aiPol.politicianName.replace(/[（(].*?[）)]/g, '').trim();

          // Search by name (exact match or normalized match)
          politician = politicians.find(
            (p) =>
              p.name === cleanName ||
              p.name === aiPol.politicianName ||
              p.name.replace(/\s+/g, '') === cleanName.replace(/\s+/g, '') ||
              p.name.replace(/\s+/g, '') === aiPol.politicianName?.replace(/\s+/g, '')
          );

          if (politician) {
            console.log(`✅ Found politician: "${aiPol.politicianName}" -> ${politician.name} (${politician.id})`);
          } else {
            console.warn(`⚠️ Politician not found by name: "${aiPol.politicianName}"`);
            console.warn(`   Cleaned name: "${cleanName}"`);
            console.warn(`   Available names: ${politicians.slice(0, 5).map((p) => p.name).join(', ')}...`);
          }
        } else if (aiPol.politicianId) {
          // Legacy: search by ID
          politician = politicians.find((p) => p.id === aiPol.politicianId);

          if (politician) {
            console.log(`✅ Found politician: ${aiPol.politicianId} -> ${politician.name}`);
          } else {
            console.warn(`⚠️ Politician not found by ID: ${aiPol.politicianId}`);
          }
        }

        if (!politician) {
          console.warn(`⚠️ Skipping invalid politician:`, aiPol);
          return null;
        }

        return {
          politicianId: politician.id,
          name: politician.name,
          groupOrParty: politician.groupOrParty,
          score: aiPol.score,
          reasons: aiPol.reasons || ['幅広い分野で活動されています'],
          suggestedMessage: generateSuggestedMessage(
            politician.name,
            query,
            aiResponse.categories[0] || '地域課題'
          ),
          links: politician.links,
        };
      })
      .filter((r): r is MatchResult => r !== null);

    // If still no results, use fallback
    if (matchResults.length === 0) {
      console.warn('⚠️ No valid matches after filtering - using fallback');
      return fallbackMatching(query);
    }

    return NextResponse.json({
      query,
      categories: (aiResponse.categories || []) as Category[],
      results: matchResults,
    });
  } catch (error) {
    console.error('❌ Match API error:', error);

    // Fallback to simple matching on error
    if (error instanceof Error && error.message.includes('OPENAI_API_KEY')) {
      return NextResponse.json({ error: 'OpenAI APIキーが設定されていません' }, { status: 500 });
    }

    console.warn('⚠️ Falling back to rule-based matching due to error');
    return fallbackMatching((await request.json()).query || '');
  }
}

/**
 * Build system prompt with politician database
 */
function buildSystemPrompt(politicians: typeof import('@/data/politicians').politicians): string {
  return `あなたは柏市議員ナビのAIマッチングアシスタントです。

## あなたの役割
ユーザーの困りごとに基づいて、最適な柏市議会議員を推薦してください。

## 利用可能なツール
- **search_statements**: 柏市議会の議事録から議員の過去発言・質問を検索できます

## カテゴリ定義（必ず1つ以上推定してください）
- 子育て: 保育園、学童、育児支援
- 福祉: 生活保護、障害者支援、バリアフリー
- 教育: 学校、いじめ、給食、教育環境
- 交通/道路: 道路整備、交通安全、バス・駅
- 防災: 避難所、防災訓練、災害対策
- 環境: ゴミ問題、リサイクル、公園、騒音
- 住宅/都市計画: 空き家、開発、再開発、駅前整備
- 高齢者: 介護、見守り、シニア支援
- 地域経済: 商店街、雇用、観光、産業振興
- 行政/手続き: 窓口、DX、オンライン申請

## 議員データベース（全36人）
議事録検索結果のnormalizedName（議員名）を参照して、以下から該当する議員を特定してください:

${politicians.map((p) => `- ${p.name}（${p.groupOrParty}）`).join('\n')}

## マッチング手順
1. ユーザーの困りごとから、関連カテゴリを1〜3個推定
2. search_statements ツールで過去の議会での質問・発言を調査
   - 返却されるnormalizedName（議員名）、snippet（発言抜粋）、highlights（キーワード）を評価
   - date（発言日）とurl（議事録URL）を記録
3. 以下の基準でスコアリング（0〜100点）:
   - 議事録での実績: +40点（直接関連）、+20点（間接関連）
   - 専門性の高さ: +30点（複数の実績あり）
   - 発言の具体性: +20点（具体的な施策や数値を含む）
   - 最近の活動: +10点（直近2年以内の発言）
4. スコア上位5人を選定（最低40点以上）
5. 各議員について具体的な「おすすめ理由」を3〜5つ生成
   - 議事録の具体的な発言内容を含める（date、snippet、urlを活用）

## 出力形式（JSON）
必ず以下の形式で返してください。**politicianNameには議員の氏名のみ（会派名を含めない）を使用**:

\`\`\`json
{
  "categories": ["子育て", "教育"],
  "politicians": [
    {
      "politicianName": "山田 太郎",
      "score": 85,
      "reasons": [
        "2023年6月8日の本会議で〇〇について質問（議事録URL: https://...）",
        "△△について複数回発言しており実績豊富",
        "××分野の専門家として活動"
      ]
    }
  ]
}
\`\`\`

**重要な注意事項**:
- politicianNameには**議員名のみ**を記載してください（例: "山田 太郎" ○、"山田 太郎（〇〇会）" ×）
- 会派名（括弧内の文字）は含めないでください
- 議員名は上記データベースと完全一致するように記載してください

## 重要な制約
- 必ず5人推薦（該当者が少ない場合は関連度の高い議員を含める）
- 「おすすめ理由」は**議事録検索結果に基づく具体的な発言・実績のみ**を記載すること
- 手動で設定されたタグや得意分野は参考にしないこと
- 根拠のない推測は避け、search_statementsツールで確認した情報のみ使用
- スコアが低すぎる場合（<40点）は、別の関連カテゴリで再検索して推薦`;
}

/**
 * Parse AI JSON response
 */
function parseAIResponse(content: string): {
  categories: string[];
  politicians: {
    politicianName?: string; // New: AI returns politician name
    politicianId?: string; // Legacy: for backward compatibility
    score: number;
    reasons: string[];
  }[];
} | null {
  // Extract JSON from code blocks if present
  const jsonMatch = content.match(/```json\n([\s\S]*?)\n```/);
  const jsonStr = jsonMatch ? jsonMatch[1] : content;

  try {
    const parsed = JSON.parse(jsonStr);
    return parsed;
  } catch (error) {
    console.error('❌ Failed to parse AI response:', error);
    console.error('Content:', content.substring(0, 200));
    return null;
  }
}

/**
 * Fallback matching (random selection when AI fails)
 */
function fallbackMatching(query: string): NextResponse {
  console.log('🔄 Using fallback matching (random selection)');

  // Random selection as fallback (no tag-based matching)
  const shuffled = [...politicians].sort(() => Math.random() - 0.5);

  return NextResponse.json({
    query,
    categories: [],
    results: shuffled.slice(0, 5).map((p) => ({
      politicianId: p.id,
      name: p.name,
      groupOrParty: p.groupOrParty,
      score: 0,
      reasons: ['議事録検索が失敗したため、ランダムに選択されました。再度お試しください。'],
      suggestedMessage: generateSuggestedMessage(p.name, query, '地域課題'),
      links: p.links,
    })),
  });
}

/**
 * Generate consultation template message
 */
function generateSuggestedMessage(politicianName: string, query: string, category: string): string {
  return `${politicianName}様

柏市在住の市民です。${category}について相談させていただきたくご連絡いたしました。

【困りごと】
${query}

お忙しいところ恐れ入りますが、ご対応いただけますと幸いです。
よろしくお願いいたします。`;
}
