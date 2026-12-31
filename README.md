
# کافه ژانت — منوی دیجیتال

سایت استاتیک تک‌فایلی روی GitHub Pages با دامنه‌ی [cafezhanet.ir](https://cafezhanet.ir).

## ساختار
- `index.html` — خروجی بیلد (دست نزن؛ توسط ورک‌فلو ساخته می‌شه)
- `src/` — سورس Next.js/React + `pack.cjs` (باندل تک‌فایلی با esbuild)
- `404.html`، `CNAME`، `.nojekyll` — فایل‌های Pages
- `.github/workflows/build.yml` — بیلد خودکار در هر تغییر `src/`

## توسعه‌ی محلی
```bash
cd src
npm install --no-save esbuild@0.28.2 react@19.3.1 react-dom@19.3.1
node pack.cjs            # → ../ZHANET-Pages.html
mv ../ZHANET-Pages.html ../index.html
python3 -m http.server 8099
