# Signature Studio

Email signature generator for Signature Group Real Estate agents. A static site: build it and host `dist/` anywhere, at any address.

- `npm install`, `npm run dev`, `npm run build`
- The published site is the `gh-pages` branch, which holds the contents of `dist/`.
- Social icons are drawn in `src/lib/socialIcons.ts`; `npm run icons` makes the PNGs in `icons/` that emails load.
- Storage settings are in `src/config.ts` and can be overridden with the variables in `.env.example`. The key there is a public (publishable) key; storage policies control what visitors can do.

**Never delete or rename files in the image bucket.** Signatures already pasted into email load images from it.
