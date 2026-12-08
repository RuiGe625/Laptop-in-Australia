# AUS NOTEBOOKS

澳洲笔记本商城的静态前端 + Vercel Serverless Checkout 骨架。页面代码在 `dist/`，图片在 `dist/assets/`，支付 API 在 `api/`。

## GitHub / Vercel 部署

1. 在 GitHub 新建仓库，然后在项目根目录执行：

```bash
git init
git add .
git commit -m "Build AUS NOTEBOOKS storefront"
git branch -M main
git remote add origin https://github.com/YOUR_NAME/YOUR_REPO.git
git push -u origin main
```

2. 在 Vercel 导入这个 GitHub 仓库。
3. Build Command 留空，Output Directory 填 `dist`。
4. 在 Vercel Project Settings → Environment Variables 加入 `.env.example` 中的变量。

## 接入 Stripe 支付

1. 在 Stripe Dashboard 创建 AU 商户账户，并先使用测试模式。
2. 添加 `STRIPE_SECRET_KEY=sk_test_...` 和 `NEXT_PUBLIC_SITE_URL=https://你的域名`。
3. 将 Stripe webhook 指向 `https://你的域名/api/webhook`，事件至少选择 `checkout.session.completed`。
4. 上线前请在 `api/webhook.js` 中加入 Stripe 签名验证，并把已支付订单写入数据库（推荐 Supabase、Neon 或 Vercel Postgres）。当前 webhook 只返回 200，不保存订单。
5. 测试支付完整流程后，再替换成 `sk_live_...`。

## 图片说明

`dist/assets/` 中的产品图是为本商城生成的商业产品视觉，不代表制造商官方实拍，也不应作为具体型号外观或配置的证明。正式销售前建议替换为 ASUS、Apple、Lenovo、HP 授权素材或你自己的库存实拍图，并重新核对价格、库存和规格。
