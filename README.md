![ReleaseVault — Offline Model Release, Tattoo Consent & Client QR](assets/banner.png)

# ReleaseVault — Offline Model Release, Tattoo Consent & Air-Gapped QR

**[All Apps ↗](https://blackpirat888.github.io/)** · **[Open Vector PDF Studio](https://blackpirat888.github.io/ReleaseVault/)** · **[Client `#prefill` QR](https://blackpirat888.github.io/ReleaseVault/#prefill)** · **[Mobile App (`/get/`)](https://blackpirat888.github.io/ReleaseVault/get/)** · **[Privacy & Legal (`/legal/`)](https://blackpirat888.github.io/ReleaseVault/legal/)**

**ReleaseVault** by **Colibri Labs** is a free, 100% client-side browser studio for working photographers, videographers, stock contributors, and tattoo, piercing & PMU artists. Generate true **1:1 vector PDFs** (`A4` & `US Letter`) and **300 DPI single-sheet Stock Release JPEGs**, or prefill client contact details optically via an air-gapped **`RV1:` QR code** (`<= 350 bytes`) with zero form uploads, zero accounts, and zero tracking SDKs.

---

## Key Capabilities (Web Studio `v1.1`)

| Capability | Specification |
| :--- | :--- |
| **Two Dedicated Studio Profiles** | **1. Photo & Video Studio:** Adult (18+) & Minor Model Release, Property Release, TFCD/TFP, Getty March-2026 biometric/AI scope, residence city/country, and independent witness.<br>**2. Tattoo, Piercing & PMU:** Sterile needle & ink lot numbers, automatic expiry-date check, body placement, and optional local self-declared intake checklist. |
| **Direct `1:1` Vector PDF (`%PDF-1.7`)** | Generated 100% offline in browser memory with embedded `Noto Sans` vector glyph outlines (`ToUnicode` CMap), `/PrintScaling /None`, a physical `100.0 mm` ruler check bar, on-glass vector Bezier signature curves, and `CONTENT SNAPSHOT SHA-256`. |
| **Stock-Ready Bilingual Sheets & `300 DPI` JPEG** | Prints authoritative English text paired with client translation (`EN`, `EN+RU`, `EN+ES`, `EN+DE`, `EN+FR`, `EN+PT`, `EN+IT`, `EN+NL`, `EN+PL`) and exports single-sheet `2480×3508` (A4) or `2550×3300` (Letter) Stock JPEGs without sensitive intake fields. |
| **Normative `RV1:` Air-Gapped Client QR** | Compact `UTF-8 JSON` (`p,n,d,e,t,c,g`, `NFC`-normalized) compressed via `RFC 1950 zlib` (`Adler-32`, `<= 259 B`) into unpadded `Base64url` (`RV1:...`, `<= 350` ASCII bytes). Cached offline via `Service Worker` (`sw.js`) after first HTTPS visit; never silently truncates client names. |
| **Privacy & Legal Guardrails** | `0` form uploads, `0` analytics, `0` external CDNs. Built-in texts are general informational samples (freely editable for your studio's attorney-approved wording) and do not constitute legal or medical advice. |

### Related Offline Tools by Colibri Labs
- **[StencilScale 1:1](https://blackpirat888.github.io/StencilScale/)** — Exact millimeter tattoo & craft stencil printing with X/Y printer calibration ([Live on iOS App Store ↗](https://apps.apple.com/app/id6849062784)).
- **[OnSite Pair](https://blackpirat888.github.io/OnSitePair/)** — Offline Before/After `4:5` photo proof & client sign-off PDF reports.
- **[ProofRoster v2.0](https://blackpirat888.github.io/ProofRoster/)** — Zero-upload team jersey & engraving roster preflight checker.
- **[Explore All Colibri Labs Apps →](https://blackpirat888.github.io/)**

---

## 🇷🇺 На русском языке

**[Все приложения ↗](https://blackpirat888.github.io/)** · **[Открыть PDF-генератор](https://blackpirat888.github.io/ReleaseVault/)** · **[Офлайн-QR клиента (`#prefill`)](https://blackpirat888.github.io/ReleaseVault/#prefill)** · **[Мобильная версия (`/get/`)](https://blackpirat888.github.io/ReleaseVault/get/)** · **[Приватность и право (`/legal/`)](https://blackpirat888.github.io/ReleaseVault/legal/)**

**ReleaseVault** от студии **Colibri Labs** — бесплатный локальный браузерный инструмент для фотографов, видеографов, стокеров и мастеров тату, пирсинга и перманентного макияжа (PMU). Работает на **100% внутри вашего браузера** без регистрации, без водяных знаков, без аналитических трекеров и без отправки анкет на сервер.

- **Два раздельных рабочих профиля:** `Photo & Video Studio` (модельный релиз `18+`, релиз несовершеннолетнего, Property Release, съёмка TFP, режим биометрии/обучения ИИ и экспорт `Stock JPEG 300 DPI`) и `Tattoo, Piercing & PMU` (учёт партий игл и пигмента с автоматической проверкой срока годности стерилизации и кнопкой «Тот же сеанс»).
- **Прямой векторный PDF `1:1` (`A4` и `US Letter`):** мгновенное скачивание чистого векторного `.pdf` со встроенными контурами `Noto Sans`, контрольным отрезком `100.0 мм`, векторной подписью на экране (или пустым полем под ручку), двуязычным режимом (`EN + язык клиента` для приёмки зарубежными фотостоками) и криптографическим отпечатком снимка документа `CONTENT SNAPSHOT SHA-256`.
- **Двусторонний офлайн-QR (`#prefill` · протокол `RV1:` `<= 350 байт`):** после первого открытия по HTTPS страница кэшируется через `Service Worker` и позволяет клиенту заполнить свои контакты на собственном телефоне без Wi-Fi и передать их оптически в камеру мастера без молчаливой обрезки ФИО.
- **Правовая оговорка:** встроенные шаблоны предоставляются исключительно как справочные образцы (вы можете свободно заменить текст на договор вашей студии), не являются юридической консультацией и не заменяют медицинскую диагностику.

© 2026–2027 **Colibri Labs** · Contact: `blackpirat888@gmail.com` · Font outlines licensed under SIL Open Font License 1.1 (`vendor/Noto.LICENSE.txt`).
