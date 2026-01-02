# Vercelデプロイ手順

このファイルには、柏市議員ナビをVercelにデプロイするための手順を記載しています。

## 前提条件

- GitHubアカウント
- Vercelアカウント（GitHubアカウントでサインアップ可能）

## デプロイ手順

### 1. GitHubリポジトリにプッシュ

このプロジェクトは既にGitで管理されています。GitHubリポジトリにプッシュしてください。

```bash
# GitHubリポジトリのURLを設定（自分のユーザー名に置き換える）
git remote add origin https://github.com/YOUR_USERNAME/giin-navi.git

# プッシュ
git push -u origin main
```

### 2. Vercelにデプロイ

#### 方法A: Vercel Webダッシュボード（推奨）

1. **Vercelにログイン**: https://vercel.com にアクセス
   - 「Sign Up」または「Log In」をクリック
   - 「Continue with GitHub」を選択してGitHubアカウントで認証

2. **新規プロジェクトを作成**:
   - ダッシュボードで「Add New...」→「Project」をクリック
   - 「Import Git Repository」セクションでGitHubリポジトリを選択
   - `giin-navi` リポジトリの「Import」ボタンをクリック

3. **プロジェクト設定**:
   - **Project Name**: `giin-navi`（または任意）
   - **Framework Preset**: Next.js（自動検出）
   - **Root Directory**: `./`（デフォルト）
   - **Build and Output Settings**: デフォルトのまま
     - Build Command: `npm run build`
     - Output Directory: `.next`
     - Install Command: `npm install`
   - **Environment Variables**: 現時点では不要

4. **デプロイ開始**:
   - 「Deploy」ボタンをクリック
   - ビルドとデプロイが自動的に開始されます（2〜3分）
   - 完了すると本番URLが発行されます（例: `https://giin-navi.vercel.app`）

5. **デプロイ完了**:
   - 「Visit」ボタンをクリックして本番サイトを確認
   - 以降、`main` ブランチへのプッシュで自動デプロイされます

#### 方法B: Vercel CLI（オプション）

```bash
# Vercel CLIをインストール
npm install -g vercel

# ログイン
vercel login

# デプロイ
vercel

# 本番環境にデプロイ
vercel --prod
```

## デプロイ後の確認事項

### 動作確認

- [ ] トップページが表示される
- [ ] 困りごと入力フォームが動作する
- [ ] 議員マッチングが正常に動作する
- [ ] 議員カードが表示される
- [ ] 相談テンプレートのコピー機能が動作する
- [ ] aboutページが表示される

### パフォーマンス確認

- Vercelダッシュボードの「Analytics」でパフォーマンスを確認
- Lighthouse スコアを確認（推奨: 90以上）

## 継続的デプロイ（CI/CD）

Vercelは自動的にCI/CDを設定します：

- **本番デプロイ**: `main` ブランチへのプッシュ → 自動デプロイ
- **プレビューデプロイ**: Pull Request作成 → プレビューURLを自動生成
- **ロールバック**: Vercelダッシュボードから以前のデプロイに戻せます

## カスタムドメインの設定（オプション）

1. Vercelダッシュボードでプロジェクトを選択
2. 「Settings」→「Domains」に移動
3. カスタムドメインを追加（例: `giin-navi.example.com`）
4. DNS設定を更新（Vercelが指示を表示）

## トラブルシューティング

### ビルドエラーが発生する場合

- ローカルで `npm run build` が成功することを確認
- Vercelのビルドログを確認
- 必要に応じて環境変数を設定

### デプロイは成功したがページが表示されない

- ブラウザのキャッシュをクリア
- Vercelのファンクションログを確認
- `/api/match` エンドポイントの動作を確認

## 環境変数（将来の拡張用）

将来Supabaseなどを導入する際は、Vercelダッシュボードで環境変数を設定：

1. プロジェクトの「Settings」→「Environment Variables」
2. 以下の変数を追加:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. 再デプロイ

## 参考リンク

- [Vercel公式ドキュメント](https://vercel.com/docs)
- [Next.jsデプロイガイド](https://nextjs.org/docs/deployment)
- [Vercel GitHubインテグレーション](https://vercel.com/docs/git/vercel-for-github)
