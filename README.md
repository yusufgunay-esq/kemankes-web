<div align="center">

<img src="assets/img/icon-192.png" width="88" alt="Kemankes icon: a sculpted K that doubles as a drawn recurve bow, a gold diamond at the nock">

# KEMANKEŞ

**Your group, not just your score.**

A calm archery scorebook for Android that plots every arrow and reads the group.

[**Open the site**](https://yusufgunay-esq.github.io/kemankes-web/) ·
[Türkçe](https://yusufgunay-esq.github.io/kemankes-web/tr/) ·
[Ask for a test seat](mailto:yusuf@gunaystudio.com?subject=Kemankes%20closed%20test)

<img src="assets/img/og-en.png" alt="Kemankes: a World Archery target face with a six-arrow group on the red, a gold group-centre cross and an ellipse, and the score 58 of 60" width="760">

</div>

---

A score tells you what you shot. **The group tells you what to fix.**

Kemankes keeps the two apart. The centre of your group is where you are actually
aiming; the size of your group is how repeatable your form was today. It draws both on
the target face, converts the offset into centimetres from your face size and distance,
and hands it back in clicks of your own sight screw, elevation and windage separately.
A good round then teaches you something.

- **Tap where it landed.** The target face is the input. A magnifier opens for
  millimetre placement, and the ring is scored by the edge of the shaft, the World
  Archery line rule, so your arrow diameter belongs in the log. Inner ten and X are
  counted apart.
- **Clicks, not adjectives.** Group centre, one-sigma ellipse, and a sight recommendation
  with the numbers behind it. The per-click travel comes from your screw and distance.
  On too few arrows it stays quiet instead of guessing.
- **Thirty rounds you can actually shoot.** World Archery 720 at 70, 60 and 50 metres,
  18 m and 25 m indoor on full, three-spot and triple faces, Vegas 300, WA field, NFAA
  field, free practice and a plain arrow counter. A World Archery timer with a 10 second
  prepare, 120 or 240 second windows and whistle signals runs beside them.
- **Every shaft has a number.** Bows with type, draw weight and draw length; arrow sets
  with spine, shaft diameter, length and fletching; numbered arrows so the one shaft that
  drifts from the group shows up as a number, not as a bad day. Sight mark table with a
  marked estimate between measured distances.
- **The log stays on your phone.** No account to shoot, no ads, no advertising SDK, no
  data broker. Export everything as JSON or CSV, import a backup with a preview. A coach
  link is optional and shares only the fields the archer ticks.

Android 7.0 and newer. English and Turkish. Light and dark. A training tool, not a
coaching credential.

## Inside

<img src="assets/img/shot-shooting-540.webp" width="24%" alt="Shooting screen with arrows plotted on three spot faces"> <img src="assets/img/shot-summary-540.webp" width="24%" alt="Session summary with the hit map, group centre and end chart"> <img src="assets/img/shot-arrows-540.webp" width="24%" alt="By-arrow analysis: each numbered shaft's distance from the group centre"> <img src="assets/img/shot-year-540.webp" width="24%" alt="Year in review: arrows, sessions, best round, active weeks">

## Try it

Kemankes is in closed testing on Android. Write two lines to
[yusuf@gunaystudio.com](mailto:yusuf@gunaystudio.com?subject=Kemankes%20closed%20test) —
how you shoot, what you want to fix — and you get the link to join, then tell us what
broke. There is no waiting-list form and no countdown.

The core is free: scoring, the rounds, history, basic statistics, export, the shooting
timer and the arrow counter. The optional Kemankeş Plus subscription adds the deep coach,
cloud sync and long-range statistics at $14.99 / ₺349 a year with a 14 day trial, plus a
lifetime option. Coach plans are priced per coach, never per athlete. Prices are shown in
the app and payment runs through Google Play.

## What this page does not claim

- Not affiliated with, or endorsed by, World Archery, NFAA, Vegas or any federation.
  Their names are used only to describe target faces and scoring rules.
- No iOS version. None is promised on the site.
- The sight suggestion is arithmetic on the shooter's own data, not a coaching verdict.

## Türkçe

**Kemankeş**, Android için sakin bir okçuluk skor defteridir. Skoru herkes yazar; Kemankeş
grubu okur: her ok hedef yüzüne işlenir, grup merkezi ve bir sigma elipsi çizilir, sapma
yüz ölçüsü ve mesafeyle santimetreye, oradan kendi nişangâh vidanın tıklarına çevrilir.
Reklam yok, hesap zorunluluğu yok, antrenman kaydı telefonda kalır. Android 7.0 ve üzeri,
Türkçe ve İngilizce. Uygulama kapalı testte; katılmak için
[yusuf@gunaystudio.com](mailto:yusuf@gunaystudio.com?subject=Kemankes%20kapali%20test)
adresine iki satır yaz.

---

## This repository

The public product page: two static pages, English at `/` and Turkish at `/tr/`, served
from the `main` branch root by GitHub Pages. It holds **only** the site: HTML, CSS, one
vanilla script, the brand fonts and the store artwork. The application source lives in a
separate private repository; the privacy policy and account-deletion pages live at
`kemankes-site`, which this site links to.

| Path | Role |
|---|---|
| `index.html` | English page: metadata, `hreflang` pair, `SoftwareApplication` + `FAQPage` JSON-LD |
| `tr/index.html` | Turkish page, same structure, Turkish copy and number formatting |
| `404.html` | Branded not-found page, `noindex` |
| `assets/css/site.css` | The app's own tokens (neutral ground, Kemankeş emerald `#1B4A3B`, tezhip gold `#C6A468` reserved for X/10), light and dark, and the layout |
| `assets/js/site.js` | The hero target: WA scoring with the shaft rule, group centre, 1-σ ellipse, sight clicks; reveals; the end rail |
| `assets/fonts/` | Self-hosted Inter WOFF2 (`latin` + `latin-ext`, so Turkish glyphs are correct) |
| `assets/img/` | App screens in WebP at two widths (English and Turkish sets), icons, the two 1200×630 OG cards |
| `assets/og/` | Render sources for the OG cards (`noindex`, not pages) |
| `llms.txt`, `sitemap.xml`, `robots.txt`, `site.webmanifest` | Discovery for search engines and AI assistants |

**The page is its own argument.** The hero target is not a screenshot: tap it and the
same arithmetic the app runs scores your arrows, draws the group centre and the ellipse
after three, and prints the sight line after six. It is plain HTML and one script, so the
copy reads without JavaScript, and the demo works with a keyboard (`Tab` to the target,
arrow keys to aim, `Enter` to loose, `R` to reset).

### Work on it

```bash
npx serve .
```

- Every claim on the page is true in the app today. Copy follows the Google Play listing.
- Both languages change together; edit `index.html` and `tr/index.html` in the same commit.
- Motion uses `transform` and `opacity` only, with a `prefers-reduced-motion` path.
- The Turkish page carries Turkish screenshots; the English page carries English ones.
  They are marked `shot-*` and `tr-shot-*`.

### Checks

Rendered in a real browser (1440 desktop and a throttled 390 phone): no axe serious
findings, CLS 0, LCP around 0.2 s desktop and 1.3 s on slow 4G, 60 fps scroll, no
horizontal overflow, no console errors.

Two warnings are deliberate:

- `assets/og/*.html` are render sources, `noindex`, not pages; missing canonical, OG and
  JSON-LD on them is expected, and they are disallowed in `robots.txt`.
- The JSON-LD carries no `aggregateRating`, because there are no real reviews yet.
  Never add a rating that no one gave.

### Publishing

GitHub Pages publishes the `main` branch root; push and it is live. If the site moves to
its own domain, update the canonical URL, the `hreflang` pairs, the Open Graph URLs,
`sitemap.xml` and `llms.txt` in the same commit.

## License

The site and its artwork are © 2026 Yusuf Günay, all rights reserved. See `LICENSE`.
The Kemankeş application is closed source; it is not in this repository.
