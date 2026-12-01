# Osobní stránka – potok

Osobní webová stránka vytvořená jako školní projekt v **Reactu (Vite)** se zaměřením
na sémantické HTML, CSS media rules a přístupnost podle WCAG 2.2 AA.

**Nasazená verze:** <https://kyblikplnejceleru.github.io/osobni-stranka/>

## Obsah

- Výrazný hero panel se statistikami, sekce O mně (včetně citátu o pozornosti),
  „Jak pracuji“, tři projekty s obrázky, dovednosti v tabulce, deník dovedností,
  brainrot bonus se vlastní ilustrací Tung Tung Tung Sahur, fotbalový motiv
  **N’Golo Kanté** s vlastní ilustrací, nativní FAQ (`details`/`summary`),
  auditní razítka a kontakt.
- Tiskový styl (`@media print`) odstraní navigaci, tlačítka a dekorace, ale zachová
  veškerý text, nadpisy, tabulku, odkazy a rozbalené odpovědi FAQ.
- Sémantické HTML renderované Reactem: jediný `h1`, logická struktura nadpisů,
  skip link se zaostřením `<main>` přes `useRef` a plná ovladatelnost klávesnicí.
  Interakce zůstávají nativní (`details`/`summary`, odkazy), bez zbytečného JS.
  Pokud se skript nenačte, zůstane v `#root` krátká sémantická záloha s odkazem
  na zprávu o přístupnosti (bez `<noscript>` alertu ve WAVE).
- Text a rozestupy v relativních jednotkách, použitelnost od nejmenšího telefonu
  po široký monitor a při kořenovém písmu 16/32/64 px (200 % a zátěžový test).
- Podrobné vyhodnocení kritérií a nálezy jsou v [ACCESSIBILITY.md](ACCESSIBILITY.md).

## Struktura repozitáře

| Cesta | Obsah |
| --- | --- |
| `index.html` | Vstupní dokument Vite, mount point `#root` se sémantickou zálohou |
| `src/main.jsx` | Připojení Reactu a import stylů |
| `src/App.jsx` | Všechny sekce a komponenty stránky |
| `css/style.css` | Styly, šest povinných media rules, kombinace a tiskový styl |
| `public/assets/img/` | Ilustrace (SVG) s popisným nebo prázdným `alt` (Tung Tung Tung Sahur, N’Golo Kanté, projekty) |
| `vite.config.js` | Base path pro GitHub Pages a kopírování dokumentů do `dist` |
| `ACCESSIBILITY.md` | Zpráva o přístupnosti, 55 kritérií WCAG 2.2 A/AA a nálezy |
| `.github/workflows/pages.yml` | `npm ci`, `npm run build` a nasazení `dist` na GitHub Pages |

## Media rules

| Pravilo | Co se mění a proč |
| --- | --- |
| Šířka okna | Tři zlomy (40/60/80 em) mění navigaci ze sloupce na řádek; hero, sekce O mně, karty, kontakt, brainrot i Kanté panel používají `flex-wrap`, takže se při velkém textu samy složí do jednoho sloupce bez vodorovného posuvníku. |
| Tmavý režim | `prefers-color-scheme` přepíná CSS proměnné, `color-scheme` a barvy posuvníků, aby text i ovládací prvky měly v obou schématech dostatečný kontrast. |
| Vyšší kontrast | `prefers-contrast: more` zvyšuje kontrast textu na AAA, zesiluje okraje, podtrhuje odkazy a odebírá přechody a obrázky za textem. |
| Omezený pohyb | `prefers-reduced-motion: reduce` vypne plynulé scrollování, animaci karet i přechody odkazů; žádná informace není sdílena jen pohybem. |
| Průhlednost | `prefers-reduced-transparency: reduce` nahrazuje průhledná pozadí karet a rozostření plnými barvami a výraznějším okrajem. |
| Vynucené barvy | `forced-colors: active` používá systémové barvy (Canvas, CanvasText, LinkText, Highlight) a nahrazuje stíny okraji karet, tlačítek i fokusu. |
| Kombinace tmavý režim + vyšší kontrast | Spojená podmínka `and` nastaví černé pozadí, bílý text a žluté odkazy, aby obě nastavení fungovala zároveň. |
| Tisk | `@media print` přepne na černobílý kontrastní výstup, skryje ovládání a dekorace a zobrazí i odpovědi FAQ; stránka se tiskne bez zbytečného pozadí. |

Každé pravidlo bylo vyvíjeno ve vlastní větvi a sloučeno pull requestem; v historii
je také vyřešený cvičný konflikt (merge commit se dvěma rodiči).

## Nasazení

Stránka se nasazuje automaticky po každém pushi do `main` pomocí GitHub Actions:
workflow nainstaluje závislosti (`npm ci`), sestaví React (`npm run build`) a nahraje
složku `dist` jako Pages artifact (`Settings → Pages → Source: GitHub Actions`).
Workflow lze spustit i ručně v záložce Actions přes `workflow_dispatch`.

## Jak ověřit media rules v DevTools

1. Otevřete stránku a stiskněte **F12**.
2. Stiskněte **Ctrl+Shift+P** (macOS **Cmd+Shift+P**), napište `Show Rendering` a vyberte panel Rendering.
3. V sekci **Emulate CSS media feature** postupně nastavte:
   - `prefers-color-scheme: dark`,
   - `prefers-contrast: more`,
   - `prefers-reduced-motion: reduce`,
   - `prefers-reduced-transparency: reduce`,
   - `forced-colors: active`.
4. Kombinaci dvou nastavení ověříte tak, že necháte zaškrtnuté `prefers-color-scheme: dark`
   a zároveň `prefers-contrast: more`.
5. Změňte šířku okna (např. 320 px, 768 px, 1440 px) a zkontrolujte, že se navigace
   přeskupí a neobjeví se vodorovný posuvník.

## Vývoj

```sh
git clone https://github.com/KyblikPlnejCeleru/osobni-stranka.git
cd osobni-stranka
npm install
npm run dev        # vývojový server
npm run build      # produkční výstup do dist/
npm run preview    # náhled sestavené verze
```

Před nasazením ověřte stránku v DevTools: Lighthouse (Accessibility), Rendering
(emulace media features), klávesnici včetně rozbalování FAQ klávesem Enter,
přiblížení 200/400 % a náhled tisku (`Ctrl+P`).
