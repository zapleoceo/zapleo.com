# zapleo.com

Personal site of **Dmitriy Zaporozhets**, AI Implementation Lead for sales and operations.
Two paths lead to a sales funnel diagnosis or an implementation discussion.

## Rules for content

- **No client or employer names** (or their products, cities that give them away, or slugs) anywhere in the
  export. `tests/build-output.test.mjs` enforces the list; add to it when a new engagement starts.
- **Numbers must be measured.** Each figure on the site has a source (see below). No source, no number.
- Keep EN, RU and UK in step: the `HomeCopy` type makes a missing field a type error.

| Public statement | Scope and evidence |
|---|---|
| 595 and 1,231 matches in 1,315 records | Same-sample comparison from the 2026 advertising attribution report. Link alone vs link and image. 636 additional matches. These are records, not sales or a time series. |
| 100+ branches | Network size for the ERP product. Rollout is phased. |
| Verification of AI reports | Staging checks of numbers, links and the geographical scope of salary estimates. |
| AIbroker timeouts | Reconciliation of billed requests with internal tracking. See the public AIbroker architecture notes. |
| 30-day review | Proposed work under ongoing support, not a historical adoption metric. |

Keep the headline, case summaries, service proof, structured data, manifest, link preview
and public/llms.txt aligned. Only publish measured operational figures with a clear
period and definition. Never link to private project sources.

Price ranges on the page are indicative and owned by Dmitriy.

## Structure

```
src/app/(en)/, src/app/[locale]/   one root layout per language, so <html lang> is correct
src/app/global-not-found.tsx       404 page
src/content/home.{en,ru,uk}.ts     all home page text (type: src/content/types.ts)
src/content/recovery.ts            /revenue-recovery/ text
src/content/privacy.ts             /privacy/ text (required by the Google OAuth consent screen of "vera")
src/components/                    header, footer, home sections, analytics consent, JSON-LD
scripts/redirects.mjs              retired URLs -> meta-refresh pages, runs after `next build`
scripts/og.mjs                     regenerates public/og.png
public/llms.txt                    the same facts, for AI assistants
```

Next.js 16 static export, React 19, one CSS file, no runtime libraries beyond those. No server, no form:
contact is Telegram and prefilled email.

## Commands

```bash
pnpm install
pnpm dev                                      # http://localhost:3000
pnpm build                                    # -> out/
pnpm lint && pnpm exec tsc --noEmit
node --test tests/*.test.mjs                  # after build: names, languages, redirects, deploy contract
CI=1 pnpm test                                # Playwright against out/
```

Set `PLAYWRIGHT_EXECUTABLE_PATH` to use an installed Chrome instead of the Playwright browser.

## Deploy

Merge to `main`: GitHub Actions lints, type-checks, builds, tests, rsyncs `out/` to nginx behind
Cloudflare and compares the live home page with the build. Old `/_next/static/` files are kept on purpose
so cached HTML keeps working (`docs/ai-ui/tasks/broader-zapleo-positioning/release-cache-incident.md`).
Without Cloudflare purge secrets the check waits for the 30-minute cache to expire.

Analytics is opt-in: [`docs/analytics-consent.md`](docs/analytics-consent.md).
