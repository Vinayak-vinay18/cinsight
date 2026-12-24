# CINsight
Checks and decodes CINs and LLPINs in the browser. Structure only; no MCA verification.

Run: `npm install`, then `npm run dev`. Test: `npm test`. Build: `npm run build`.
Deploy (Vercel or Netlify): import the repo; build command `npm run build`, output folder `dist`.
Code tables are in `src/data/codes.ts`; validation is in `src/utils/validator.ts`.
