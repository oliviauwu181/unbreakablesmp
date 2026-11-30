# UNBREAKABLE SMP website

React + Vite + Tailwind CSS + Lucide. A static site: no backend, no environment variables.

## Install and run

Requires Node.js 20 or newer.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## What to edit

| What | File |
| --- | --- |
| Discord invite, server IP, background path | `src/config/site.js` |
| Voting sites | `src/config/voteLinks.js` |
| Price unit for Ranks and Keys | `src/config/currency.js` |
| Keys and the Vote Key | `src/config/keys.js` |
| Ranks: price, perks, commands, colours, buy links | `src/config/ranks.js` |
| Coin packages and coin currency | `src/config/coins.js` |
| Store tabs | `src/config/store.js` |
| Product pictures | `public/images/coins/`, `ranks/` and `keys/` |

Links containing `example.com` or `REPLACE_ME` are placeholders: the button shows
a "not set up yet" message instead of opening anything. Paste a real URL and it
opens in a new tab.

If you change the server IP, also update the description tag in `index.html`.
A new store tab also needs an icon and a product list in `src/components/Store.jsx`.

## Purchase notice

A popup telling visitors that purchases happen on Discord appears once per browser
session. Edit its text in `src/components/PurchaseNotice.jsx`. It uses `discordUrl`
from `src/config/site.js`.

The Buy buttons still open each product's own `url`. To send buyers to Discord,
set those URLs to your invite link.

## Add your background image

The wallpaper is not included. The site shows an original placeholder scene until you add yours.

1. Download your wallpaper (https://wall.alphacoders.com/big.php?i=1347935).
   Check that you have permission to use it on your website.
2. Resize to about 1920px wide and compress to under ~400 KB (for example with https://squoosh.app).
3. Save it as `public/images/background.jpg`, then commit and push.

For another name or format, change `backgroundImage` in `src/config/site.js`.

## Server status

Data comes from `https://api.mcstatus.io/v2/status/java/<your IP>`, requested from
the visitor's browser every 30 seconds. The API caches results, so changes can take
a little while to appear. A failed request shows "Unavailable", which is different
from "Offline". The player list only appears if your server shares it.

## Deploy with GitHub and Vercel

1. Create an empty repository on GitHub.
2. In this folder:
   ```bash
   npm install            # creates package-lock.json; commit it
   npm run build          # confirm it builds
   git init
   git add .
   git commit -m "UNBREAKABLE SMP website"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
3. At https://vercel.com choose **Add New > Project** and import the repository.
4. Keep the detected **Vite** preset (build `npm run build`, output `dist`) and click **Deploy**.
5. To use your own domain, add it under **Project > Settings > Domains**.
   Keep the `play.` DNS record pointing at your Minecraft server.

Every later push to `main` redeploys the site.

## Before you sell anything

Servers that charge money must follow Mojang's usage guidelines
(https://www.minecraft.net/en-us/usage-guidelines). Review every rank, coin pack and
especially paid crate key against them, and avoid anything that gives a gameplay advantage.

## Disclaimer

Not an official Minecraft server. Not approved by or associated with Mojang or Microsoft.

### Rank commands

The ranks include commands such as `/Fly`, `/Heal`, `/Feed` and `/Repair`. These may count as
a competitive gameplay advantage, which Mojang's guidelines do not allow servers to sell.
Check this before enabling real purchases.
