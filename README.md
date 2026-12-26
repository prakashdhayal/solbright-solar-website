# solbright-solar-website

The website of **Solbright Solar Solution**: solar materials supply and solar installation. Plain static pages built
with [Astro](https://astro.build). 18 static pages (no server, no database); not published yet.

```bash
npm ci
npm run dev      # http://localhost:4321/solbright-solar-website/
npm run build    # lists what the client still has to give, then builds dist/
npm run check    # type-check
npm test         # build, then the Playwright tests
```

| What | Where |
|---|---|
| Name, phone, WhatsApp, email, branches, brands, domain, menu | `src/data/site.ts` (`TBD` = still to come) |
| Material categories, their tables (**sample rows**) and guides | `src/data/materials.ts` |
| Enquiry list and both forms (they write a WhatsApp message) | `src/scripts/list.ts` |
| Header, footer, the list's panel | `src/layouts/Base.astro` |
| Look | `src/styles/global.css` |
