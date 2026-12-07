# Hazırkur — QR Menu & POS (Adisyon) demos

Front-end demos of **Hazırkur**, a QR menu and restaurant order/POS product for cafés and restaurants in Turkey.
Plain HTML, CSS and JavaScript — no framework, no build step. The businesses are fictional, photos are from Unsplash.

**Live:** https://mahmutaslann.github.io/hazirkur-demos/

| Demo | What it shows |
|---|---|
| [`adisyon/`](adisyon/) | Order & POS system: cashier, waiter, kitchen screens, reports and admin. State lives in `localStorage` and syncs live between tabs of the same browser |
| [`qr-standart/`](qr-standart/) | Basic QR menu |
| [`qr-pro/`](qr-pro/) | QR menu with table number (`?masa=5`) and themes |
| [`qr-platinum/`](qr-platinum/) | Two branches, each with its own QR code, plus a branch panel |
| [`qr-lux/`](qr-lux/) | Premium menu: 5 themes, branch selection, Turkish / English |

`qr-ortak/` holds the menu data, styles, script and photos shared by the Standart, Pro and Platinum menus.

The production product (multi-tenant panel, ordering, payments, licensing) is not in this repository.

Product site: https://www.hazirkur.com.tr
