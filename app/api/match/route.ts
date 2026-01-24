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
  let query = '';

  try {
    const body = await request.json();
    query = body.query;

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

    // Call OpenAI Responses API with MCP server and web search
    // Timeout: 120 seconds to ensure fast response
    const apiCallPromise = openai.responses.create({
      model: 'gpt-5-mini',
      tools: [
        {
          type: 'mcp',
          server_url: process.env.MCP_SERVER_URL || 'http://localhost:3001/mcp',
          server_label: 'kashiwa_gikai',
          require_approval: 'never',
        },
        {
          type: 'web_search_preview',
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
              text: `困りごと: ${query}\n\n⏱️制約: 120秒以内完了必須。search_statements（議事録）は**1回のみ実行**（カテゴリキーワード1語のみで検索、議員名禁止）。web_searchで補完。JSON形式のみ返却（\`\`\`json不可）`,
            },
          ],
        },
      ],
    });

    // Set 120-second timeout
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('API_TIMEOUT')), 120000)
    );

    const response = await Promise.race([apiCallPromise, timeoutPromise]);

    console.log('🤖 OpenAI Responses API response:', {
      model: 'gpt-5-mini',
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
      } else if (item.type === 'web_search_call') {
        console.log(`      🌐 Web Search performed`);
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

    // Handle timeout
    if (error instanceof Error && error.message === 'API_TIMEOUT') {
      console.warn('⚠️ API timeout (120s) - falling back to random matching');
      return NextResponse.json({
        query,
        categories: [],
        results: fallbackMatchingResults(query),
        warning: '⏱️ 検索に時間がかかったため、簡易マッチングを使用しました。再度お試しください。',
      });
    }

    // Fallback to simple matching on error
    if (error instanceof Error && error.message.includes('OPENAI_API_KEY')) {
      return NextResponse.json({ error: 'OpenAI APIキーが設定されていません' }, { status: 500 });
    }

    console.warn('⚠️ Falling back to rule-based matching due to error');
    return fallbackMatching(query);
  }
}

/**
 * Build system prompt with politician database
 */
function buildSystemPrompt(politicians: typeof import('@/data/politicians').politicians): string {
  return `柏市議員ナビAI: 困りごとに最適な柏市議会議員5人を120秒以内に推薦

## ツール使用制限（速度最優先・厳守）
- search_statements: **1回のみ実行**。カテゴリキーワード1語のみで検索（例: "保育園"、"道路"、"防災"）。**議員名禁止・複数検索禁止**
- web_search: 優先使用。カテゴリや議員名で検索可（最大2回）

## カテゴリ
子育て/福祉/教育/交通・道路/防災/環境/住宅・都市計画/高齢者/地域経済/行政・手続き

## 議員（36人）
${politicians.map((p) => `${p.name}（${p.groupOrParty}）`).join(', ')}

## 手順（厳密に従う）
1. カテゴリ推定（1個のみ）
2. search_statements: カテゴリの代表キーワード1語で**1回だけ**検索（例: "子育て"→"保育園"）
3. web_search: 「柏市議会 [カテゴリ]」で1～2回検索
4. スコアリング: 議事録マッチ50点+Web活動30点+具体性20点
5. 上位5人選定
6. 各議員の理由を3個作成

## 出力（JSON必須）
{
  "categories": ["カテゴリ"],
  "politicians": [
    {
      "politicianName": "議員名（会派名不要）",
      "score": 85,
      "reasons": ["理由1", "理由2", "理由3"]
    }
  ]
}

制約: 必ず5人/JSON形式厳守/120秒以内/search_statementsは1回のみ/複数検索は絶対禁止`;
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
  if (!content || content.trim().length === 0) {
    console.error('❌ Empty AI response');
    return null;
  }

  // Try multiple extraction strategies
  let jsonStr = content.trim();

  // Strategy 1: Extract from markdown code blocks (```json ... ```)
  const jsonMarkdownMatch = content.match(/```(?:json)?\s*\n?([\s\S]*?)\n?```/);
  if (jsonMarkdownMatch) {
    jsonStr = jsonMarkdownMatch[1].trim();
    console.log('📝 Extracted JSON from markdown code block');
  }

  // Strategy 2: Find JSON object pattern { ... }
  if (!jsonStr.startsWith('{')) {
    const jsonObjectMatch = content.match(/\{[\s\S]*\}/);
    if (jsonObjectMatch) {
      jsonStr = jsonObjectMatch[0];
      console.log('📝 Extracted JSON object pattern');
    }
  }

  // Strategy 3: Remove common prefixes
  jsonStr = jsonStr
    .replace(/^Here is the JSON response:?\s*/i, '')
    .replace(/^Here's the result:?\s*/i, '')
    .replace(/^Response:?\s*/i, '')
    .trim();

  try {
    const parsed = JSON.parse(jsonStr);

    // Validate structure
    if (!parsed.categories || !Array.isArray(parsed.categories)) {
      console.error('❌ Invalid response: missing or invalid categories');
      return null;
    }
    if (!parsed.politicians || !Array.isArray(parsed.politicians)) {
      console.error('❌ Invalid response: missing or invalid politicians');
      return null;
    }

    console.log('✅ Successfully parsed AI response');
    return parsed;
  } catch (error) {
    console.error('❌ Failed to parse AI response:', error);
    console.error('Content preview:', content.substring(0, 300));
    console.error('Attempted to parse:', jsonStr.substring(0, 300));
    return null;
  }
}

/**
 * Fallback matching results (random selection when AI fails)
 */
function fallbackMatchingResults(query: string): MatchResult[] {
  console.log('🔄 Using fallback matching (random selection)');

  // Random selection as fallback
  const shuffled = [...politicians].sort(() => Math.random() - 0.5);

  return shuffled.slice(0, 5).map((p) => ({
    politicianId: p.id,
    name: p.name,
    groupOrParty: p.groupOrParty,
    score: 0,
    reasons: ['検索がタイムアウトしたため、ランダムに選択されました。'],
    suggestedMessage: generateSuggestedMessage(p.name, query, '地域課題'),
    links: p.links,
  }));
}

/**
 * Fallback matching (random selection when AI fails)
 */
function fallbackMatching(query: string): NextResponse {
  return NextResponse.json({
    query,
    categories: [],
    results: fallbackMatchingResults(query),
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
