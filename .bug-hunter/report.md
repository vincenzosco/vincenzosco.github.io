# Bug Hunter — Audit Report

**Target:** `/private/var/folders/zw/qvnlq_8x0v313sck_0xcxw_r0000gn/T/opencode/vincenzosco-pages`
**Modalità:** scan-only (single pass)
**File scansionati:** 4 (`index.html`, `css/style.css`, `js/data.js`, `js/app.js`)
**Run ID:** `run-bug-hunter-vincenzosco-pages-001`
**Generato:** 2026-12-25T07:05:00.000Z
**Threat model:** non caricato
**Dipendenze:** non applicabile (solo CDN: Tailwind, GSAP, FontAwesome)

---

## Riepilogo

| Metrica | Valore |
|---|---|
| Finding totali | 7 |
| Confermati (REAL_BUG) | 3 |
| Dismissi (NOT_A_BUG) | 4 |
| Manual review | 0 |
| Non revisionati | 0 |

**Verdetti finali:** 3 bug reali confermati (2 Medium, 1 Low), 4 segnalazioni escluse come non-bug.

---

## Finding confermati (REAL_BUG)

### BH-001 — Event listener moltiplicati sui filtri progetti
- **File / linea:** `js/app.js` — 109-111 (definizione listener 98-107)
- **Categoria:** logic · **Severità:** Medium
- **Trigger:** clic su un bottone filtro (Tutti / Mobile / Web) dopo il caricamento
- **Evidenza:** `initFilters()` è invocato due volte (righe 109 e 111) senza rimuovere i listener precedenti; ogni `.filter-btn` accumula un handler `addEventListener('click', …)` per chiamata, quindi un singolo clic esegue il filtro N volte (attualmente 2).
- **CWE/STRIDE:** N/A (non è una finding di sicurezza)
- **Verdetto:** REAL_BUG
- **Fix suggerito:** chiamare `initFilters()` una sola volta, oppure usare un unico event listener delegato sul contenitore `#projectsGrid` o un flag di inizializzazione.

### BH-002 — GSAP / ScrollTrigger duplicati che perdono riferimenti
- **File / linea:** `js/app.js` — 198-199 (creazione trigger 163-196)
- **Categoria:** resource-leak · **Severità:** Medium
- **Trigger:** caricamento pagina e scroll
- **Evidenza:** `initAnimations()` è invocato due volte (righe 198-199) senza uccidere i `ScrollTrigger` precedenti; ogni chiamata crea nuovi `gsap.to({ scrollTrigger: … })` per `.reveal` e `.skill-bar-fill` senza `gsap.getById()`/`kill()` o `ScrollTrigger.getAll().forEach(t => t.kill())`. I trigger duplicati competono, possono far partire le reveal due volte e lasciare riferimenti a elementi già animati/rimossi dal DOM (memory leak).
- **CWE/STRIDE:** N/A (non è una finding di sicurezza)
- **Verdetto:** REAL_BUG
- **Fix suggerito:** chiamare `initAnimations()` una sola volta, oppure eseguire `ScrollTrigger.getAll().forEach(t => t.kill())` e `gsap.killTweensOf()` prima di ricreare i trigger.

### BH-003 — Mismatch chiave i18n (valore email in inglese)
- **File / linea:** `index.html` — 180
- **Categoria:** data-integrity · **Severità:** Low
- **Trigger:** cambio lingua in EN (clic su `#langBtn`)
- **Evidenza:** `#contactEmailVal` usa `data-en="contactEmailVal"` (chiave inesistente nel dizionario) mentre `data-it="contact.emailVal"`; `js/data.js` (dizionario `en`) contiene `contact.emailVal` ma non `contactEmailVal`; in `js/app.js` la funzione `t()` restituisce la chiave letterale quando il valore non si trova (riga 33). In inglese si mostra la stringa `contactEmailVal` anziché l'indirizzo email.
- **CWE/STRIDE:** N/A (non è una finding di sicurezza)
- **Verdetto:** REAL_BUG
- **Fix suggerito:** allineare `index.html` riga 180 a `data-en="contact.emailVal"` (o aggiungere la chiave `contactEmailVal` al dizionario `en`).

---

## Finding esclusi (NOT_A_BUG)

### BH-004 — Classe CSS `.hero-cta` usata ma non definita
- **File / linea:** `index.html` — 74-75
- **Categoria:** logic · **Severità:** Low
- **Trigger:** nessuno (nessun impatto visivo)
- **Evidenza:** `index.html` righe 74-75 applicano `class="btn-accent hero-cta"` e `class="btn-outline hero-cta"`; `css/style.css` non contiene alcuna regola `.hero-cta`.
- **Motivo dell'esclusione:** gli elementi sono già pienamente stilizzati da `.btn-accent` e `.btn-outline` (definiti in `css/style.css` righe 227 e 247), quindi la classe mancante non produce alcun effetto visivo mancante né regresso. È al più una classe morta non dannosa.
- **CWE/STRIDE:** N/A
- **Verdetto:** NOT_A_BUG

### BH-005 — Immagine progetto su dominio inesistente (con fallback)
- **File / linea:** `js/data.js` — progetto `retro-port` (campo `img`)
- **Categoria:** error-handling · **Severità:** Low
- **Trigger:** rendering scheda progetto `retro-port`
- **Evidenza:** l'URL dell'immagine è su un dominio inesistente, ma `js/app.js` riga 81 genera l'`img` con `onerror="this.src='https://ui-avatars.com/api/?name=Immagine+non+disponibile&…'"`.
- **Motivo dell'esclusione:** l'immagine non carica ma viene immediatamente sostituita dal fallback `ui-avatars`; l'utente non vede mai un'immagine rotta.
- **CWE/STRIDE:** N/A
- **Verdetto:** NOT_A_BUG

### BH-006 — Riferimento a elemento inesistente (protetto)
- **File / linea:** `js/app.js` — 23, 202-204
- **Categoria:** error-handling · **Severità:** Low
- **Trigger:** nessuno
- **Evidenza:** `document.getElementById('nonEsistente')` restituisce `null` (`ghostEl`), ma l'accesso è sorvegliato da `if (ghostEl)` (righe 202-204); `addEventListener` non viene mai invocato su `null`.
- **Motivo dell'esclusione:** nessun errore runtime possibile su questo percorso.
- **CWE/STRIDE:** N/A
- **Verdetto:** NOT_A_BUG

### BH-007 — Ternary ridondante no-op
- **File / linea:** `js/app.js` — 45
- **Categoria:** logic · **Severità:** Low
- **Trigger:** nessuno
- **Evidenza:** `el.textContent = value === key ? value : value;` — entrambi i rami restituiscono `value`.
- **Motivo dell'esclusione:** operazione esteticamente ridondante senza effetto funzionale.
- **CWE/STRIDE:** N/A
- **Verdetto:** NOT_A_BUG

---

## Categorie verificate (nessun problema trovato)

| Categoria controllo | Esito |
|---|---|
| Classi CSS usate nell'HTML ma non definite in `css/style.css` | Solo `.hero-cta` (BH-004), ininfluente — nessun altro |
| Classi Tailwind arbitrarie non generate dal CDN | Nessuna: tutte le utility (`bg-[#000000]`, `text-slate-400`, `ml-2`, `text-rose-500`, `leading-relaxed`, …) sono compilate dal JIT CDN di Tailwind |
| Animazioni GSAP/ScrollTrigger duplicate / riferimenti persi | Confermato BH-002 |
| Event listener moltiplicati | Confermato BH-001 |
| Immagini rotte o senza fallback | Nessuna immagine rotta visibile (BH-005 ha fallback) |
| i18n chiavi mancanti / mismatch | Confermato BH-003 (`data-en="contactEmailVal"` inesistente) |

---

## Macchina

I risultati strutturati sono in:
- `.bug-hunter/triage.json` (scope/budget deterministico)
- `.bug-hunter/hunter-findings.json` (claim del Hunter)
- `.bug-hunter/skeptic.json` (contraddittorio Skeptic)
- `.bug-hunter/referee.json` (verdict finali Referee)
- `.bug-hunter/scan-report.json` (report macchina unito)

Questo report è una vista umana di `.bug-hunter/scan-report.json`; il JSON è la fonte di verità per l'automazione.
