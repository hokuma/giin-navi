import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <h1 className="text-3xl font-bold mb-6">このサイトについて</h1>

      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold mb-3">サービスの目的</h2>
        <p className="text-gray-700 leading-relaxed">
          「柏市議員ナビ」は、柏市民の皆様が日々の暮らしの中で感じる困りごとや相談したいことを、どの市議会議員に相談すればよいかを簡単に見つけられるサービスです。
        </p>
        <p className="text-gray-700 leading-relaxed mt-2">
          議員の活動分野や得意テーマから、あなたの困りごとに最適な議員をマッチングします。
        </p>
      </div>

      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold mb-3">対象地域</h2>
        <p className="text-gray-700 leading-relaxed">
          現在、<strong className="text-blue-600">千葉県柏市</strong>
          のみを対象としています。
        </p>
        <p className="text-gray-700 leading-relaxed mt-2">
          地域を固定することで、より正確で実用的な情報提供を実現しています。
        </p>
      </div>

      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold mb-3">使い方</h2>
        <ol className="list-decimal list-inside space-y-2 text-gray-700">
          <li>トップページの入力欄に、あなたの困りごとを自由に入力してください</li>
          <li>「議員を探す」ボタンをクリックすると、候補議員が表示されます</li>
          <li>
            各議員カードには、名前・会派・得意分野・おすすめ理由・相談テンプレート・関連リンクが表示されます
          </li>
          <li>相談テンプレートをコピーして、議員への連絡にご活用ください</li>
        </ol>
      </div>

      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold mb-3">マッチング方法</h2>
        <p className="text-gray-700 leading-relaxed">
          現在はキーワードベースのルールマッチングを採用しています。入力された困りごとからカテゴリを推定し、議員の得意分野タグと照合してスコアリングを行います。
        </p>
        <p className="text-gray-700 leading-relaxed mt-2">
          将来的にはAIベースのより高度なマッチング（RAG等）への対応も予定しています。
        </p>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold mb-3 text-yellow-800">免責事項</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>
            本サービスは参考情報として提供されるものであり、マッチング結果の正確性や適切性を保証するものではありません
          </li>
          <li>
            実際に議員へ相談される際は、ご自身の判断と責任において行ってください
          </li>
          <li>議員情報は定期的に更新していますが、最新情報は柏市議会の公式サイトでご確認ください</li>
          <li>本サービスの利用により生じたいかなる損害についても、運営者は責任を負いかねます</li>
        </ul>
      </div>

      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold mb-3">技術スタック</h2>
        <ul className="list-disc list-inside space-y-1 text-gray-700">
          <li>Next.js (App Router)</li>
          <li>TypeScript</li>
          <li>Tailwind CSS</li>
          <li>ルールベースマッチング（将来的にSupabase + RAG対応予定）</li>
        </ul>
      </div>

      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold mb-3">フィードバック</h2>
        <p className="text-gray-700 leading-relaxed mb-3">
          ご意見・ご要望がございましたら、以下のフォームよりお寄せください。
        </p>
        <a
          href="https://forms.gle/example-feedback-form"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded transition"
        >
          フィードバックフォームを開く
        </a>
      </div>

      <div className="text-center mt-8">
        <Link
          href="/"
          className="inline-block bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-8 rounded transition"
        >
          トップページに戻る
        </Link>
      </div>
    </div>
  );
}
