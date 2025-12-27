'use client';

import { useState } from 'react';
import { sampleQueries } from '@/lib/classify';
import type { MatchResponse } from '@/app/api/match/route';

export default function Home() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState<MatchResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      setError('困りごとを入力してください');
      return;
    }

    setLoading(true);
    setError('');
    setResults(null);

    try {
      const response = await fetch('/api/match', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query }),
      });

      if (!response.ok) {
        throw new Error('エラーが発生しました');
      }

      const data: MatchResponse = await response.json();
      setResults(data);
    } catch (err) {
      setError('エラーが発生しました。もう一度お試しください。');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleExampleClick = (example: string) => {
    setQuery(example);
    setError('');
  };

  const handleCopyMessage = async (message: string) => {
    try {
      await navigator.clipboard.writeText(message);
      alert('相談文をコピーしました');
    } catch (err) {
      console.error('Copy failed:', err);
      alert('コピーに失敗しました');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* ヘッダー */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold mb-2">柏市議員ナビ</h1>
        <p className="text-gray-600 mb-1">困りごとに合った議員を探せます</p>
        <p className="text-sm font-semibold text-blue-600 bg-blue-50 inline-block px-4 py-2 rounded">
          対象：千葉県柏市
        </p>
      </div>

      {/* 入力フォーム */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-8">
        <form onSubmit={handleSubmit}>
          <label htmlFor="query" className="block text-sm font-medium text-gray-700 mb-2">
            困りごとを教えてください
          </label>
          <textarea
            id="query"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={4}
            placeholder="例：保育園が足りなくて困っています"
          />

          {/* 例文チップ */}
          <div className="mt-4 mb-4">
            <p className="text-xs text-gray-500 mb-2">例文をクリックして入力できます：</p>
            <div className="flex flex-wrap gap-2">
              {sampleQueries.map((example, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleExampleClick(example)}
                  className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-full transition"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>

          {error && <div className="text-red-600 text-sm mb-4">{error}</div>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-md transition"
          >
            {loading ? '検索中...' : '議員を探す'}
          </button>
        </form>
      </div>

      {/* ローディング表示 */}
      {loading && (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <p className="mt-2 text-gray-600">議員を検索しています...</p>
        </div>
      )}

      {/* 結果表示 */}
      {results && !loading && (
        <div>
          {results.categories.length > 0 && (
            <div className="mb-4">
              <p className="text-sm text-gray-600">
                検出されたカテゴリ：
                <span className="ml-2">
                  {results.categories.map((cat, i) => (
                    <span
                      key={i}
                      className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded mr-1"
                    >
                      {cat}
                    </span>
                  ))}
                </span>
              </p>
            </div>
          )}

          {results.results.length === 0 ? (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
              <p className="text-gray-700">
                該当する議員が見つかりませんでした。
                <br />
                別の言い方で試してみてください。
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <h2 className="text-xl font-bold">おすすめの議員（{results.results.length}人）</h2>
              {results.results.map((politician) => (
                <div
                  key={politician.politicianId}
                  className="bg-white shadow-md rounded-lg p-6 border-l-4 border-blue-500"
                >
                  {/* 議員情報 */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold mb-1">{politician.name}</h3>
                    <p className="text-sm text-gray-600">{politician.groupOrParty}</p>
                  </div>

                  {/* 得意分野タグ */}
                  <div className="mb-4">
                    <p className="text-xs text-gray-500 mb-1">得意分野：</p>
                    <div className="flex flex-wrap gap-1">
                      {politician.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* おすすめ理由 */}
                  <div className="mb-4">
                    <p className="text-xs text-gray-500 mb-1">おすすめ理由：</p>
                    <ul className="list-disc list-inside text-sm text-gray-700">
                      {politician.reasons.map((reason, i) => (
                        <li key={i}>{reason}</li>
                      ))}
                    </ul>
                  </div>

                  {/* 相談テンプレート */}
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-1">
                      <p className="text-xs text-gray-500">相談テンプレート：</p>
                      <button
                        onClick={() => handleCopyMessage(politician.suggestedMessage)}
                        className="text-xs bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded transition"
                      >
                        コピー
                      </button>
                    </div>
                    <div className="bg-gray-50 p-3 rounded text-sm whitespace-pre-wrap border">
                      {politician.suggestedMessage}
                    </div>
                  </div>

                  {/* リンク */}
                  <div>
                    <p className="text-xs text-gray-500 mb-2">関連リンク：</p>
                    <div className="flex flex-wrap gap-2">
                      {politician.links.map((link, i) => (
                        <a
                          key={i}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-blue-600 hover:text-blue-800 underline"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
