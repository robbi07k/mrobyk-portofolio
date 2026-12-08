# 05 - Inventaris Komponen

## Header
- Markup ringkas: `<header class="a-bar"><a class="a-me">...</a><a class="a-ib">...</a></header>`
- Variants: app bar mobile dan top header desktop.
- State: link default, focus-visible, sticky.
- CSS kunci: height 66px mobile/76px desktop, backdrop-filter, padding 16px/32px.
- Bukti: `app.css:132-138`, `site.css:31-44`.

## CTA WhatsApp
- Markup: `<a class="wa">[Ikon][Label]</a>`.
- Variants: header chip, fixed bar mobile, hero button, sheet button.
- State: default, active scale(.97), hover blue darker.
- Aksesibilitas: link, target `_blank` disertai `rel="noopener"` pada referensi.
- Bukti: `site.css:94-103`, `app.css:119-127`.

## Shortcut/icon tile
- Markup: `<button class="a-ico tN" data-case="[key]"><i>[SVG]</i>[Label]</button>`.
- Variant: 8 warna melalui `.t1` sampai `.t8`.
- State: active/pressed, keyboard button.
- CSS: 56x56 icon, radius 19px, glass gradient.
- Dipakai di home dan quiz.
- Bukti `app.css:35-41`, `:143-147`.

## Card baris
- Markup: `<a class="a-li"><span class="th">...</span><span class="tx">...</span><i class="chev">...</i></a>`.
- Variants: demo, klien, hasil quiz.
- State: default, active background.
- CSS: grid 52px 1fr 20px, min-height 76px.
- Bukti `app.css:170-180`.

## Bottom navigation
- Markup: `<nav class="a-nav"><a data-tab="home">...`.
- Variant: active pill dan chat button.
- State: `aria-current="page"`, label hanya tampil active.
- CSS: fixed, 420px max, bottom safe area.
- Keyboard: anchor, tetapi tidak ada roving/tablist.
- Bukti `app.css:308-328`.

## Tab/pemilih jenis usaha
- Desktop: `<div role="tablist"><button role="tab" aria-controls>`.
- Mobile: shortcut buttons membuka sheet, bukan tab.
- Keyboard desktop: ArrowLeft/Right, Home/End.
- Bukti `site.js.download:169-180`.
- Mobile pemilih Demo/Klien: tab dengan ArrowLeft/Right.
- Bukti `app.js.download:163-178`.

## Demo jump nav
- Markup: `<nav class="a-jumps"><a class="a-jump">`.
- State: `.on` saat section aktif melalui scroll spy.
- CSS: sticky top 72px.
- Bukti `app.css:153-168`.

## Card proyek/klien
- Desktop: `<article class="work">`.
- Mobile: baris `.a-li` atau sheet case study.
- CSS: `scroll-snap`, grid 3 desktop, 84% card mobile.
- Bukti `site.css:87-98`, `app.css:170-180`.

## Carousel/scroll horizontal
- Markup: `.swipe` dengan `.work` atau `.clips` dengan `.clip`.
- State: scroll.
- JavaScript: scroll listener dan dots.
- Bukti `site.js.download:77-120`.

## Sheet/modal
- Markup: `<dialog class="a-sheet">` atau `<dialog class="menu">`.
- State: open, closing, backdrop.
- Aksesibilitas: `aria-label`, tombol close, Esc handler.
- Fokus native dialog.
- Bukti `app.css:218-221`, `app.js.download:76-94`.

## Quiz
- Markup: `.quiz`, `.q[data-step]`, `.q-opt`, `.q-tile`, `.q-result`.
- State: step 1-5, progress 25-100%, answer pressed.
- Button redo dan back.
- CSS: grid 4/3 tiles dan 2 options.
- Bukti `app.css:329-380`.

## Segmented control
- Markup: `<div class="a-seg"><button role="tab">`.
- State: `aria-selected`, `tabindex`.
- Keyboard: left/right.
- Bukti `app.css:292-307`, `app.js.download:163-178`.

## Focus, active, disabled
- Global `:focus-visible` outline 2px blue offset 3px.
- Press feedback memakai scale(.97) atau .95.
- Disabled: quiz result dan arrow row.
- Reduced motion menghapus transform/animation pada banyak elemen.
- Bukti `site.css:480-514`, `app.css:391-449`.
