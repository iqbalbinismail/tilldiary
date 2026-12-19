# Changelog

All notable changes to TillDiary are documented here.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project follows [Semantic Versioning](https://semver.org/).

## [0.1.0] - 2026-12-19

First version, built for testing with real shops.

### Added

- First-run setup: shop name, currency (₹ INR or AED), language (English / Malayalam), optional owner PIN.
- Daily close entry: opening cash; sales split by cash, UPI, card and delivery apps; expenses by category (raw materials, gas, packaging, salary, rent, electricity & water, delivery, other) with optional note and paid-by-cash / paid-by-bank-UPI choice; cash counted.
- Live cash check: expected cash and short / extra / balanced difference, in words and colour.
- History of saved days with view, edit and confirmed delete.
- Daily summary with one-tap WhatsApp share and copy-to-clipboard.
- Monthly report: days closed, total sales, total expenses, net profit/loss, and expense breakdown by category; protected by the owner PIN when one is set.
- Backup export/import as JSON (validated, confirmed before replacing data) and CSV export of daily records.
- Clearly marked sample data that can be loaded and removed without touching real entries.
- Full English and Malayalam interface, in-app help guide in both languages.
- Installable, offline-first PWA (manifest + service worker); all data stays on the device, no accounts, no tracking.
- Calculation unit tests runnable with `node tests/calc.test.js`.
