import { NextRequest, NextResponse } from 'next/server';
import { politicians } from '@/data/politicians';
import { classifyQuery, Category } from '@/lib/classify';

export interface MatchResult {
  politicianId: string;
  name: string;
  groupOrParty: string;
  tags: string[];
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
 * 議員マッチングAPI
 * POST /api/match
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { query } = body;

    if (!query || typeof query !== 'string') {
      return NextResponse.json({ error: '入力が必要です' }, { status: 400 });
    }

    if (query.trim().length === 0) {
      return NextResponse.json({ error: '困りごとを入力してください' }, { status: 400 });
    }

    // カテゴリ推定
    const categories = classifyQuery(query);

    // マッチングスコアリング
    const scoredPoliticians = politicians.map((politician) => {
      let score = 0;
      const reasons: string[] = [];

      // カテゴリとタグの一致でスコアリング
      for (const category of categories) {
        if (politician.tags.includes(category)) {
          score += 10;
          reasons.push(`${category}分野に精通しています`);
        }
      }

      // タグに含まれるキーワードのマッチング
      for (const tag of politician.tags) {
        if (query.includes(tag)) {
          score += 5;
          if (!reasons.some((r) => r.includes(tag))) {
            reasons.push(`${tag}に関する活動を積極的に行っています`);
          }
        }
      }

      // 相談テンプレート文の生成
      const suggestedMessage = generateSuggestedMessage(
        politician.name,
        query,
        categories[0] || '地域課題'
      );

      return {
        politicianId: politician.id,
        name: politician.name,
        groupOrParty: politician.groupOrParty,
        tags: politician.tags,
        score,
        reasons: reasons.length > 0 ? reasons : ['幅広い分野で活動されています'],
        suggestedMessage,
        links: politician.links,
      };
    });

    // スコア順にソートして上位3〜5人を返す
    const results = scoredPoliticians
      .filter((p) => p.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);

    // スコアが0の場合は全議員から3人をランダムに返す
    if (results.length === 0) {
      const shuffled = [...scoredPoliticians].sort(() => Math.random() - 0.5);
      const randomResults = shuffled.slice(0, 3).map((p) => ({
        ...p,
        score: 1,
        reasons: ['幅広い分野で活動されています'],
      }));

      return NextResponse.json({
        query,
        categories: [],
        results: randomResults,
      });
    }

    return NextResponse.json({
      query,
      categories,
      results,
    });
  } catch (error) {
    console.error('Match API error:', error);
    return NextResponse.json({ error: 'サーバーエラーが発生しました' }, { status: 500 });
  }
}

/**
 * 相談テンプレート文を生成
 */
function generateSuggestedMessage(
  politicianName: string,
  query: string,
  category: string
): string {
  return `${politicianName}様

柏市在住の市民です。${category}について相談させていただきたくご連絡いたしました。

【困りごと】
${query}

お忙しいところ恐れ入りますが、ご対応いただけますと幸いです。
よろしくお願いいたします。`;
}
