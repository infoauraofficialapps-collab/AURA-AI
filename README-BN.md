# AURA-AI — সেটআপ নির্দেশিকা

## কী আছে
- বাংলা-প্রাধান্য AI chat ওয়েব অ্যাপ
- Cloudflare Worker API
- Cloudflare Workers AI binding
- মোবাইল-উপযোগী responsive interface এবং PWA manifest

## যা লাগবে
- Cloudflare account
- Node.js এবং npm
- Wrangler CLI

## লোকালি চালানো
1. ZIP extract করুন।
2. টার্মিনালে project folder খুলুন।
3. চালান: `npm install -D wrangler`
4. চালান: `npx wrangler login`
5. চালান: `npx wrangler dev`

## Cloudflare-এ deploy
1. `npx wrangler login`
2. `npx wrangler deploy`

`wrangler.toml`-এ Workers AI binding দেওয়া আছে। আপনার Cloudflare account/region-এ Workers AI চালু থাকতে হবে এবং নির্দিষ্ট model উপলব্ধ থাকতে হবে। Model না চললে `src/worker.js`-এ model ID বদলাতে হবে।

## গুরুত্বপূর্ণ
- Cloudflare Workers AI-তে free usage limit/eligibility বদলাতে পারে। Dashboard-এ বর্তমান limit যাচাই করুন।
- এটি প্রাথমিক MVP; login, user accounts, persistent chat history, abuse protection, privacy policy ও production monitoring এখনো যোগ করা হয়নি।
- কোনো API key বা secret browser code-এ রাখবেন না।
- AI উত্তর ভুল হতে পারে; চিকিৎসা/আইন/অর্থের সিদ্ধান্তে যাচাই জরুরি।
