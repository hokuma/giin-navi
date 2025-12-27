# CLAUDE.md - AI開発者向けプロジェクトガイド

このファイルは、AIアシスタント（Claude等）がプロジェクトを理解し、効率的に開発支援を行うための情報をまとめたものです。

## プロジェクト概要

**柏市議員ナビ** - 柏市民の困りごとに最適な市議会議員をマッチングするWebサービス（MVP版）

- **対象地域**: 千葉県柏市（固定）
- **ログイン**: 不要
- **データベース**: 不要（将来Supabaseに移行予定）
- **マッチング**: ルールベース（将来RAGに移行予定）

## アーキテクチャ設計思想

### 1. 将来の拡張性を考慮した設計

**現在**: ルールベース（キーワードマッチング）
**将来**: RAG（Retrieval-Augmented Generation）

- `lib/classify.ts` のインターフェースを変更せずにRAGに差し替え可能
- `data/politicians.ts` を Supabase のテーブルに移行可能な型定義

### 2. シンプルなデータフロー

```
ユーザー入力
  ↓
app/page.tsx (クライアント)
  ↓
POST /api/match (app/api/match/route.ts)
  ↓
lib/classify.ts (カテゴリ推定)
  ↓
data/politicians.ts (議員データ)
  ↓
スコアリング → 結果返却
```

### 3. 1ページで完結するUX

- メインページ（`/`）で入力・表示が完結
- `/about` で詳細情報
- ページ遷移を最小限に

## ファイル構成と役割

### コアロジック

**`lib/classify.ts`**
- カテゴリ推定ロジック
- 10カテゴリ × 多数のキーワード
- RAG移行時はこのファイルを差し替え

**`app/api/match/route.ts`**
- マッチングAPI（POST /api/match）
- スコアリングアルゴリズム実装
- レスポンス型: `MatchResponse` (query, categories, results)

**`data/politicians.ts`**
- 36人の実データ（2025年1月時点の柏市議会議員）
- 8つの会派（公明党、柏清風、みらい構想かしわ、日本共産党、市民サイド、共創かしわ、無所属の会、柏エナジー）
- 出典: https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/
- Supabase移行時は `lib/db.ts` などに置き換え

### UI層

**`app/page.tsx`**
- メインページ（クライアントコンポーネント）
- 状態管理: query, loading, error, results
- 例文チップ、コピー機能

**`app/about/page.tsx`**
- 静的ページ
- 免責事項、フィードバック導線

**`app/layout.tsx`**
- ルートレイアウト
- ヘッダー（ロゴ + aboutリンク）
- フッター

## データ構造

### Politician型

```typescript
interface Politician {
  id: string;           // 一意のID
  name: string;         // 氏名
  groupOrParty: string; // 会派/政党
  tags: string[];       // 得意分野タグ（カテゴリと一致）
  links: {              // 外部リンク（2つ以上必須）
    label: string;
    url: string;
  }[];
}
```

### MatchResult型

```typescript
interface MatchResult {
  politicianId: string;
  name: string;
  groupOrParty: string;
  tags: string[];
  score: number;          // マッチングスコア
  reasons: string[];      // おすすめ理由（箇条書き）
  suggestedMessage: string; // 相談テンプレート文
  links: { label: string; url: string }[];
}
```

### カテゴリ

```typescript
type Category =
  | '子育て'
  | '福祉'
  | '教育'
  | '交通/道路'
  | '防災'
  | '環境'
  | '住宅/都市計画'
  | '高齢者'
  | '地域経済'
  | '行政/手続き';
```

## スコアリングアルゴリズム

現在のルールベース:

1. **カテゴリマッチ**: 推定カテゴリと議員タグが一致 → +10点
2. **キーワードマッチ**: 入力文に議員タグが含まれる → +5点
3. **スコア0の場合**: ランダムに3人を返す

### 将来の改善案

- タグの重み付け（主要タグ vs サブタグ）
- 議員の活動実績データの追加
- ユーザーフィードバックによる学習

## 開発時の注意点

### 1. 議員データの追加・編集

`data/politicians.ts` を編集する際：

- **tags は必ずカテゴリ名と一致させる**（`lib/classify.ts` の `Category` 型）
- links は最低2つ以上（要件）
- id は一意に

### 2. カテゴリの追加

新しいカテゴリを追加する場合：

1. `lib/classify.ts` の `Category` 型に追加
2. `categoryKeywords` にキーワードリストを追加
3. `exampleQueries` に例文を追加
4. 議員データの tags に適用

### 3. APIレスポンスの拡張

`app/api/match/route.ts` のレスポンスを変更する場合：

- `MatchResponse` 型を更新
- `app/page.tsx` のレンダリング部分も更新

### 4. スタイリング

- Tailwind CSS を使用
- カラーパレット: blue（メイン）, gray（テキスト）, green（タグ）, yellow（警告）
- レスポンシブデザイン考慮（container, px-4）

## 将来の拡張計画

### Phase 2: Supabase導入

**必要な作業**:

1. Supabaseプロジェクト作成
2. テーブル設計:
   - `politicians` テーブル
   - `categories` テーブル
   - `politician_tags` 中間テーブル
3. `lib/db.ts` 作成（Supabase クライアント）
4. `data/politicians.ts` のデータをマイグレーション
5. `app/api/match/route.ts` で Supabase から取得

### Phase 3: RAG導入

**必要な作業**:

1. Supabase Vector でベクトル検索環境構築
2. 議員の活動記録・質疑内容をテキストデータ化
3. OpenAI Embeddings でベクトル化
4. `lib/classify.ts` を `lib/rag.ts` に置き換え
5. セマンティック検索でマッチング

### Phase 4: ユーザー機能

- ログイン（Supabase Auth）
- 相談履歴の保存
- お気に入り議員
- フィードバック機能（役に立った/立たなかった）

## テスト時のサンプル入力

以下の入力でテストすると各カテゴリが推定されます：

- 「保育園が足りなくて困っています」 → 子育て
- 「通学路が危険で改善してほしい」 → 交通/道路
- 「ゴミ出しのルールが分かりにくい」 → 環境
- 「商店街が寂れていて活性化したい」 → 地域経済
- 「避難所の場所や設備について相談したい」 → 防災
- 「空き家が増えて困っています」 → 住宅/都市計画

## トラブルシューティング

### ビルドエラー

```bash
npm run build
```

- 型エラー: `tsconfig.json` の strict モード確認
- リントエラー: `npm run lint` で詳細確認

### マッチングが動作しない

1. `lib/classify.ts` のキーワード辞書を確認
2. 議員の tags がカテゴリと一致しているか確認
3. ブラウザのコンソールでAPIレスポンスを確認

### スタイルが適用されない

1. `npm run dev` を再起動
2. Tailwind のパス設定（`tailwind.config.ts`）を確認

## 参考リンク

- [Next.js App Router ドキュメント](https://nextjs.org/docs/app)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Supabase](https://supabase.com/docs)
- [柏市議会](https://www.city.kashiwa.lg.jp/gikai/)

---

このドキュメントは、AIアシスタントがプロジェクトの文脈を理解し、一貫性のある開発支援を行うために作成されました。
