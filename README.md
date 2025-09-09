# poker-stakehub

このリポジトリは Next.js + Supabase を用いた「poker stakehub」プロジェクトの雛形です。

## 概要
非エンジニアの方が Vercel へ公開できるように、必要なファイルと手順を含めています。

## 重要
このリポジトリには Supabase のキーやその他の機密情報は含めていません。Vercel と Supabase 上で環境変数を設定してからデプロイしてください。

## 使い方（ローカル）
1. Node.js をインストール
2. `npm install`
3. `.env.local` に以下を設定:
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
   - SUPABASE_SERVICE_ROLE_KEY (必要に応じて)
4. `npm run dev`

## Supabase スキーマ
`supabase/sql/schema.sql` を Supabase の SQL Editor に貼り付けて実行してください。

## Vercel での公開（手順は詳しい GUI スクリーンショットを README に追記して下さい）
1. GitHub にリポジトリを PUSH
2. Vercel で New Project → GitHub リポジトリを選択 → Deploy
3. Vercel Project Settings → Environment Variables に下記を追加:
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
   - SUPABASE_SERVICE_ROLE_KEY (Sensitive)
   - ADMIN_EMAIL (初期: jinnet9219@gmail.com)
   - ADMIN_PATH (任意)
   - SUPABASE_RESET_REDIRECT_URL
4. (任意) Vercel Cron Jobs で `/api/cron/expire-posts` を日次実行する設定を追加

---

## ライセンス
MIT
