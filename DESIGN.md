# Design

<!-- impeccable:design-schema 1 -->

## World

Editoriale minimale — portfolio developer come pubblicazione stampata di piccolo formato, non come applicazione web. Carta nero, inchiostro bianco, un solo accento cromatico (#0ea5e9), tipografia Outfit (display) + Inter (corpo), spaziature ampie, gerarchia tipografica forte, nessun elemento decorativo, nessun gradiente, nessun glassmorphism, nessun blob animato, nessun effetto 3D.

## Palette

- Sfondo: #000000 (nero assoluto)
- Testo principale: #ffffff
- Testo secondario: #737373
- Linee/bordi: #1a1a1a
- Accento: #0ea5e9
- Accento hover: #0284c7
- Selezione testo: #0ea5e9 su bianco

## Type

- Display: Outfit, pesi 700/800, tracking -0.02em a -0.04em
- Corpo: Inter, peso 400/500/600, line-height 1.6
- Misura corpo: max 75ch
- Display max: 6rem

## Radius

0.5rem (elementi piccoli), 2rem (foto profilo, frame hero)

## Components

- Navbar: fisso in alto, border-bottom 1px #1a1a1a, backdrop blur, logo circolare 32px, link testuali, azioni (lingua, tema, contatti)
- Bottoni: accento solido (#0ea5e9 su nero, testo nero), outline (bordo #1a1a1a, testo bianco, bordo #0ea5e9 al hover), border-radius 999px
- Hero: split viewport, copia a sinistra, foto profilo a destra, badge in alto, titolo display, sottotitolo, due CTA
- About: griglia 2 colonne, foto profilo grande, testo, due stat card (anni esperienza, app pubblicate)
- Skills: 3 colonne (Mobile, Full Stack, Tool), barre di avanzamento per skill, pillole per tool
- Progetti: griglia responsive, card con immagine miniatura, badge categoria, titolo, descrizione, tag tecnici, link esterno
- Esperienza: timeline verticale con linea accent a sinistra, cerchi accent, contenuto card
- Contatti: sinistra con email e GitHub, destra con form (nome, email, oggetto, messaggio, invia)
- Footer: logo, nome, sottotitolo, lingua/italia con cuore e bandiera

## Motion

Un solo momento authored: reveal al caricamento (nav, badge, titolo, sottotitolo, CTA, foto profilo), reveal allo scroll (.reveal), skill bar che si riempiono allo scroll, hover su bottoni e link (traslazione -1px, ombra accent). Tutto con `prefers-reduced-motion` rispettato.

## Accessibility

Contrasto 4.5:1, focus ring visibile, tastiera navigabile, `prefers-reduced-motion`, immagini con alt e fallback, form con label visibili.

## Direction Contract

- **THESIS:** Un portfolio developer come pubblicazione editoriale minimale: nero, bianco, un accento. Rifiuta gli effetti AI, i gradient-blob, il glassmorphism, le animazioni 3D esagerate.
- **OWN-WORLD:** Palette nero/bianco/accento, tipografia Outfit+Inter, spaziature ampie, componenti ricostruiti nel vocabolario del form (nessun componente stock).
- **STORY:** Il visitor capisce chi è Vincenzo, cosa sa fare, vede i progetti e lo contatta in pochi secondi.
- **FIRST VIEWPORT:** Badge, titolo "Vincenzo Scopacasa", sottotitolo, due CTA (progetti / scrivimi), foto profilo a destra.
- **FORM:** Unica superficie, griglia verticale, sezioni distinte da bordi, nav fissa, footer chiuso.
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
