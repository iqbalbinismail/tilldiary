# Contributing to TillDiary

Thank you for helping small shops close their day with confidence. You do not need to be a programmer to contribute — shop owners telling us what confused them is just as valuable as code.

## Report a bug

Open an issue with the **Bug report** template. Please include:

- What you did, step by step
- What you expected, and what happened instead
- Your phone model and browser (for example: Galaxy A04e, Chrome)
- The app version (Settings → About)

Never post your real shop figures, PIN, or backup file in an issue.

## Suggest a feature

Open an issue with the **Feature request** template. Tell us the real closing-time problem first, then your idea. TillDiary stays deliberately small — one narrow job done well — so features are added only when real shops ask for them.

## Add or improve a translation

All interface text lives in the `STRINGS` object at the top of `app.js`, one block per language (`en`, `ml`).

1. Copy the `en` block, rename the key to your language code (for example `ta` for Tamil, `hi` for Hindi, `ar` for Arabic).
2. Translate every string. Keep words simple — imagine a tired shop owner at 10 pm.
3. Keep placeholders like `{amount}`, `{date}`, `{sales}` exactly as they are.
4. Add your language to the language dropdowns in `app.js` (`langOptions`).
5. Run `node tests/calc.test.js` — it checks that language blocks have matching keys for English/Malayalam; please make sure your block has the same keys too.

Fixes to the Malayalam wording are especially welcome.

## Code contributions

- **Vanilla HTML/CSS/JavaScript only. No build step, no frameworks, no CDN or external resources.** The app must keep working fully offline on low-end phones and on GitHub Pages.
- Keep touch targets large (at least ~48px) and words simple.
- Money maths belongs in the pure functions at the top of `app.js` (`totalSales`, `expectedCash`, `monthlySummary`, …) so it stays unit-testable. Add or update tests in `tests/calc.test.js` for any calculation change.
- All user-facing text must go through `STRINGS` in **both** English and Malayalam.
- Data stays on the device. Do not add analytics, tracking, accounts, or network calls.
- Bump the service worker cache name in `service-worker.js` when app files change, and add a `CHANGELOG.md` entry.

Before opening a pull request, please run:

```bash
node --check app.js
node --check service-worker.js
node tests/calc.test.js
python3 -m http.server 8000   # then open http://localhost:8000 and try the daily close flow
```

## Maintainer

TillDiary is maintained by Mohammed, who tests on a low-end Android phone, gathers shop-owner feedback, and decides releases. The code was built with AI assistance, disclosed in the README.
