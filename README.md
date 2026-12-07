# News Bundle

A simple, big-type news app for older readers. Local news first, favorite papers one tap away,
plus podcasts, radio, live TV news and YouTube news channels.

## Put it on GitHub Pages
1. Make a new repository on GitHub (for example `news-bundle`).
2. Upload every file from this zip to the top level of the repository.
3. Go to **Settings → Pages**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.
4. After a minute, open `https://YOUR-NAME.github.io/news-bundle/` on a phone.

## Files
- `Chomsky.otf` – the masthead lettering (free font by Fredrick Brennan, SIL Open Font License; see `Chomsky-OFL.txt`)
- `index.html` – the page and its styles
- `app.js` – how the app works
- `sources.js` – the list of newspapers, podcasts, radio, TV and YouTube channels (edit this to add or remove sources)
- `sw.js`, `manifest.json`, icons – let it install on the Home Screen and open offline

## How the news gets in
Headlines come from each paper's public RSS feed, or from Google News when a paper has no feed.
Because browsers block reading other sites directly, feeds pass through free public relay services
(allorigins, corsproxy.io, codetabs, rss2json). If one is down, the app tries the next.
Weather comes from Open-Meteo; ZIP and postal codes are looked up with Zippopotam.us.

## Subscriptions
News Bundle never stores passwords. Readers sign in once on the newspaper's own site and let the
phone save the password; they then stay signed in.

## Updating
After changing files, bump `CACHE` in `sw.js` (for example `newsbundle-v2`) so phones pick up the new version.
