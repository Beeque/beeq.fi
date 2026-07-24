# beeq.fi

Minimal dark artist landing for [beeq.fi](https://beeq.fi) — brand hero, canvas nebula background, custom Spotify panel with opt-in embed.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Output lands in `dist/`. Deploy only `index.html`, hashed `assets/`, and public files to Kapsi `~/sites/beeq.fi/www/` — do not wipe other site paths or touch `buhuto.beeq.fi`.

## Spotify data

Featured releases live in `src/data/spotify.ts`. Update titles, album URLs, and cover images there (no Spotify API backend).
