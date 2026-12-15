# 会計管理アプリ

商品を追加し、注文・支出の管理が行えるアプリケーションです。
旧Laravel（PHP）版を Next.js + TypeScript で作り直したものです。
旧版のデータ・アカウントは引き継がず、新規登録から使う前提です。

## 機能

- 認証（メールアドレス＋パスワード、新規登録・ログイン・ログアウト）
- 商品（goods）: 一覧・登録・編集
- 注文（orders）: 商品ごとの個数を入れて会計を登録、一覧（会計ごとの合計）・詳細・日別集計
- 支出（spends）: 一覧（合計つき）・登録

旧版にあったPost機能と未完成のCash画面は移植していません。
旧版の `cash` テーブル（会計のまとまり）は `checkouts`、`order` テーブルは `order_items` に対応します。
データの本人絞り込みは旧版になかったため、ログインしたユーザー間で共有する形にしています。

## 構成

- Next.js（App Router）+ TypeScript + Tailwind CSS
- DB: PostgreSQL + Drizzle ORM
  - ローカル開発: 組み込みPostgreSQL（PGlite）が `.data/pglite` にデータを保存（外部DB不要、テーブルは自動作成）
  - 公開時: Neon等のPostgreSQLを `DATABASE_URL` で指定
- 認証: Auth.js（NextAuth v5、Credentials）
- バリデーション: zod（Server Actions）

## ローカル起動手順

```sh
npm install
cp .env.example .env.local
# .env.local の AUTH_SECRET にランダムな文字列を設定する（例: openssl rand -base64 32）
npm run dev
```

http://localhost:3000 を開き、「新規登録」からアカウントを作成してログインしてください。
ローカルデータは `.data/pglite` に保存されます（削除すると初期化されます）。

ビルド確認:

```sh
npm run build
npm run typecheck
```

DB接続が無い環境でもビルドは通ります（画面はリクエスト時に描画されます）。

## 公開時に必要な作業（未実施）

公開はまだ行っていません。公開する場合は次の手順が必要です。

1. Neon（https://neon.tech）でプロジェクトを作成し、PostgreSQLの接続文字列を取得する
2. `DATABASE_URL=<接続文字列> npm run db:push` でスキーマを反映する
3. Vercelにこのリポジトリを連携し、環境変数 `AUTH_SECRET` と `DATABASE_URL` を設定してデプロイする
4. 公開範囲（新規登録を開放するか、自分だけにするか）を決める。開放する場合は登録制限やメール確認の追加を検討する

パスワードリセット・メール確認は未実装です。必要になったら追加してください。
