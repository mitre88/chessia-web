# ChessIA website

Product page, privacy policy, support and terms for [ChessIA](https://apps.apple.com/app/id6761317879), in English (`/`) and Spanish (`/es`).

Live at https://chessia-web.vercel.app. Every push to `main` is published.

## Work on it

```sh
npm install
npm run dev
npm run typecheck
npm run build && npm run start -- -p 4610   # then, in another terminal:
npm run check                               # pages, links, languages, contact and wording
npm run check -- https://chessia-web.vercel.app
```

- Text: `src/content`. Address, contact, App Store link and the date of the legal pages: `src/lib/site.ts`.
- The policy describes what the app stores and sends. If that changes in the app, change `src/content/privacy.tsx` and the date first.
- `scripts/scene.py` projects the app's board for the hero and `scripts/assets.py` prepares the screenshots, pieces and share images from the app repository.
- The site is always dark, like the app.
