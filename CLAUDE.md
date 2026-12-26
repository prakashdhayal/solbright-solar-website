# CLAUDE.md - solbright-solar-website

A client's website: **Solbright Solar Solution** (materials trading + installation, several branches). Read the workspace
rules in `..\CLAUDE.md` too; commands and files are in the README.

- The look is its own: cobalt / white / orange, square edges, Archivo + Public Sans. All wording is written for this
  site; never copy text from another one.
- No prices: buyers "ask for today's price". English only for now. Both dealers and the public buy.
- Only what the client told us: no "authorised dealer", warranty, subsidy or savings claims without written proof.
- Every material table is SAMPLE data; it must be replaced (and `SAMPLE` set to false) before the site goes live.
- Without the client's number WhatsApp opens and asks whom to send to: fill `CONTACT` in site.ts before going live.
- Static only (`output: "static"`): no server code, no database; the forms write a WhatsApp message in the browser.
- Internal links always through `link()`.
