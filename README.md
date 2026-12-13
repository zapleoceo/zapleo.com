# zapleo.com

Personal site of **Dmitriy Zaporozhets**: AI systems architect and AI lead. It sells that role, shows six
pieces of work without naming clients or employers, and gives indicative price ranges.

## Rules for content

- **No client or employer names** (or their products, cities that give them away, or slugs) anywhere in the
  export. `tests/build-output.test.mjs` enforces the list; add to it when a new engagement starts.
- **Numbers must be measured.** Each figure on the site has a source (see below). No source, no number.
- Keep EN, RU and UK in step: the `HomeCopy` type makes a missing field a type error.

| Figure | Source (measured 2026-12-12) |
|---|---|
| 100+ branches | branch scope of the ERP product's analytics and org structure |
| 580k+ events, 13k+ people and organisations | memory system database |
| 1–4 s search | measured latency of the memory search |
| 8,700+ agent tasks in 14 days, 97% completed; 16,000+ successful calls | LLM gateway database |
| 12 providers | active providers in the gateway |
| 270+ tasks, 8,000+ agent messages | task office database, 2026-10-09 to 2026-12-12 |
| 800k+ messages, 200k+ listings | listing collector database |
| 45.2% → 93.6% (1,335 leads), 1,956 calls, ~80 conversations a day | past sales project, July–August 2026 |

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
