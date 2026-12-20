# Simply Veggie – home page

Static marketing page (no build needed). Open `index.html` or run `python3 -m http.server 5180`.

- **Text, numbers, clients, team:** `content.js`
- **Client logos:** `assets/clients/`
- **Order button address:** set `IS_PROD` in `.env` (`1` = order.sveggie.co.in, `0` = dev.web.sveggie.co.in), then run `node apply-env.js`. It writes `env.js`. With no `env.js` the page uses the live address.
- **Hosting:** upload the folder as it is. Do not upload `.env`.

## Vercel
`vercel.json` runs `node apply-env.js` on every deploy, so the **IS_PROD** environment variable set in Vercel's Project Settings → Environment Variables picks the Order address (`1` = live, `0` = dev). Change it, then redeploy.
