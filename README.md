# 柏市議員ナビ

柏市民の困りごとを、どの市議会議員に相談すればよいかを見つけられるWebサービスです。

## 概要

「柏市議員ナビ」は、市民が日常生活で感じる困りごとや課題を入力すると、その内容に適した市議会議員をマッチングして提案するサービスです。

### 主な機能

- **困りごと入力**: 自由文で困りごとを入力
- **議員マッチング**: カテゴリ推定とタグマッチングで最適な議員を提案
- **相談テンプレート**: コピー可能な相談文を自動生成
- **議員情報表示**: 得意分野、会派、関連リンクを表示

### 対象地域

現在は **千葉県柏市** のみを対象としています。

## 技術スタック

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **ルールベースマッチング** (将来的にSupabase + RAG対応予定)

## ローカル開発

### 必要要件

- Node.js 18.x 以上
- npm または yarn

### セットアップ手順

1. **依存パッケージのインストール**

```bash
npm install
```

2. **開発サーバーの起動**

```bash
npm run dev
```

3. **ブラウザでアクセス**

[http://localhost:3000](http://localhost:3000) を開いてください。

### その他のコマンド

```bash
# ビルド
npm run build

# 本番サーバー起動
npm start

# リント
npm run lint

# フォーマット
npm run format
```

## プロジェクト構造

```
giin-navi/
├── app/
│   ├── api/
│   │   └── match/
│   │       └── route.ts        # マッチングAPI
│   ├── about/
│   │   └── page.tsx            # aboutページ
│   ├── layout.tsx              # ルートレイアウト
│   ├── page.tsx                # トップページ
│   └── globals.css             # グローバルスタイル
├── data/
│   └── politicians.ts          # 議員データ（36人・実データ）
├── lib/
│   └── classify.ts             # カテゴリ推定ロジック
├── public/                     # 静的ファイル
├── .eslintrc.json              # ESLint設定
├── .prettierrc                 # Prettier設定
├── next.config.ts              # Next.js設定
├── tailwind.config.ts          # Tailwind設定
├── tsconfig.json               # TypeScript設定
└── package.json
```

## 主要ファイルの説明

### `data/politicians.ts`

柏市議会議員の実データ（36人・2025年1月時点）を定義しています。

- 出典: [柏市議会議員名簿](https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/)
- 8つの会派: 公明党(7)、柏清風(7)、みらい構想かしわ(6)、日本共産党(5)、市民サイド(3)、共創かしわ(3)、無所属の会(3)、柏エナジー(2)

```typescript
export interface Politician {
  id: string;
  name: string;
  groupOrParty: string;
  tags: string[];
  links: { label: string; url: string }[];
}
```

### `lib/classify.ts`

入力文からカテゴリを推定するロジックを実装しています。

- カテゴリ: 子育て、福祉、教育、交通/道路、防災、環境、住宅/都市計画、高齢者、地域経済、行政/手続き
- キーワード辞書によるマッチング
- 将来的にRAGに差し替え可能な設計

### `app/api/match/route.ts`

マッチングAPIのエンドポイント。

- POST `/api/match` でリクエスト受付
- カテゴリ推定 → スコアリング → 上位3〜5人を返却
- レスポンス形式:

```typescript
{
  query: string;
  categories: Category[];
  results: MatchResult[];
}
```

### `app/page.tsx`

メインページのUIコンポーネント（クライアントコンポーネント）。

- 困りごと入力フォーム
- 例文チップ（クリックで入力）
- ローディング/エラー表示
- 議員カード表示（相談テンプレートのコピー機能付き）

## Vercelへのデプロイ

### 手順

1. **GitHubにプッシュ**

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

2. **Vercelにログイン**

[Vercel](https://vercel.com) にアクセスしてログイン

3. **新規プロジェクト作成**

- "New Project" をクリック
- GitHubリポジトリを選択
- プロジェクト名を設定
- フレームワークプリセット: Next.js（自動検出）
- "Deploy" をクリック

4. **デプロイ完了**

数分で自動的にデプロイが完了し、本番URLが発行されます。

### 環境変数

現在は環境変数不要ですが、将来Supabaseなどを導入する際は以下を設定します:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-key
```

## 将来の拡張予定

- [ ] Supabaseによるデータベース化
- [ ] RAG（Retrieval-Augmented Generation）によるマッチング高度化
- [ ] ユーザー認証・マイページ機能
- [ ] 相談履歴の保存
- [ ] 他の自治体への対応拡大

## ライセンス

MIT

## お問い合わせ

フィードバックやご質問は、[フィードバックフォーム](https://forms.gle/example-feedback-form) よりお寄せください。
