# TillDiary

**Close the day. Know your profit.**

TillDiary is a free, offline-first **daily closing book for small shops** — tea stalls, thattukadas, bakeries, juice shops, small restaurants and retail shops that still close the day in a paper notebook or a WhatsApp message.

It is not full accounting, GST software, inventory, or a POS. Its one narrow job is the daily close, done in under two minutes on the phone already in your pocket.

> Screenshots: coming soon. (Maintainer: add real screenshots from a phone here before the first public release.)

## What it does

- **Daily close entry** for any date: opening cash, sales split by cash / UPI / card / delivery apps, and expenses by simple categories (raw materials, gas, packaging, salary, rent, electricity & water, delivery, other).
- **Cash check:** each expense is marked *paid by cash* or *paid by bank / UPI*. TillDiary works out the expected cash in hand (opening cash + cash sales − cash expenses) and clearly shows whether the counted cash is **short, extra, or balanced** — in words, not colour alone.
- **History:** open, edit, or delete any past day (delete asks for confirmation with the date and totals).
- **Daily summary** you can share on WhatsApp in one tap, or copy as text.
- **Monthly report:** total sales, total expenses, net profit/loss, expense breakdown by category, and days closed.
- **Owner PIN (optional)** protects the monthly profit screen on a shared phone. Honest note: a PIN gives privacy, not strong security. It is stored only as a hash, never as plain text.
- **English + Malayalam** interface with large buttons and simple words. Currency: ₹ (INR) or AED.
- **Backup:** export/import your whole book as a JSON file, and export daily records as CSV. Import validates the file and asks before replacing anything.
- **Sample data** (clearly marked SAMPLE) so a new shop owner can see how it works, removable without touching real entries.
- **Installable PWA:** add it to the home screen on Android or iPhone. No app store, no account, no server cost.

## Privacy

- All data is stored **only on your device** (browser local storage).
- No accounts, no server, no analytics, no tracking, no ads.
- The app loads **no external resources**. The only outside link is the WhatsApp share button, which opens only when you tap it.
- Because data is local, **export a backup regularly** (Settings → Backup). If the phone is lost, the backup file is your book.

## Honest limits

- Profit figures are only as good as the entries. TillDiary is a daily book, not audited accounting or tax advice.
- One shop, one phone for now: no cloud sync, staff logins, menu billing, inventory, customer credit book, thermal printing, or multiple outlets in v0.1.0. Features are added only when real users ask for them.
- A PIN on a shared phone is privacy protection, not strong security.

## Run it locally

No build step and no dependencies — it is plain HTML, CSS and JavaScript.

```bash
git clone <this-repo-url>
cd tilldiary
python3 -m http.server 8000
# open http://localhost:8000 on your computer or phone (same Wi-Fi)
```

Opening `index.html` directly from a file also works for trying it, but the installable/offline PWA features need it served over HTTP(S).

Run the calculation tests (Node.js, no dependencies):

```bash
node tests/calc.test.js
```

## Deploy free on GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repository, go to **Settings → Pages**.
3. Under "Build and deployment", choose **Deploy from a branch**, select the `main` branch and the `/ (root)` folder, and save.
4. GitHub gives you a public URL like `https://<username>.github.io/tilldiary/`. Share that link with shop owners; on Android Chrome they can tap **⋮ → Add to Home screen / Install app**, and on iPhone Safari **Share → Add to Home Screen**.

## Roadmap

- [x] v0.1.0 — daily close, cash check, history, monthly report, English/Malayalam, backup/CSV, sample data
- [ ] Test with real shops and fix what they stumble on
- [ ] Screenshots and a short Malayalam guide with pictures
- [ ] More languages (Tamil, Hindi, Arabic) with community translations
- [ ] Only what real users ask for next (for example: customer credit book, cloud backup, multiple outlets)

## Contributing

Bug reports, feature ideas and translations are very welcome — see [CONTRIBUTING.md](CONTRIBUTING.md). Shop owners: telling us what confused you at closing time is the most valuable contribution of all.

## About this project

TillDiary is maintained by **Mohammed**, who tests it on a low-end Android phone, talks to shop owners, writes the Malayalam/English help text, and decides releases. The code was **built with AI assistance** (disclosed honestly rather than claiming otherwise); maintenance, testing and product decisions are the maintainer's.

## Licence

[MIT](LICENSE) — free to use, copy, change and share.
