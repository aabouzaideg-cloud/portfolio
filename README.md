# Portfolio — Abdullah AbouZaid

A static, dependency-free portfolio site. No build step, no framework. Open `index.html` and it works.

```
portfolio/
├── index.html                  # home: hero, metrics, work, experience, capabilities, about, contact
├── work/
│   ├── placepilot.html         # 01 — product case study
│   ├── crux.html               # 02 — requirements / BRD
│   ├── ghealth.html            # 03 — Go CLI + FastAPI build
│   ├── union-insurance.html    # 04 — TOGAF enterprise architecture capstone
│   └── vca.html                # 05 — Perlée campaign strategy capstone
├── assets/
│   ├── styles.css              # design system + all layout
│   ├── main.js                 # nav state, scroll reveal, filters, metric count-up
│   ├── Abdullah_AbouZaid_CV.pdf
│   └── img/                    # charts and figures pulled from the capstone decks
└── README.md
```

## View locally

```bash
cd ~/portfolio
python3 -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` directly by double-click also works — everything is relative paths.

## Deploy

**GitHub Pages** (free, 2 minutes):

```bash
cd ~/portfolio
git init && git add . && git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/aabouzaideg-cloud/portfolio.git
git push -u origin main
```

Then: repo → Settings → Pages → Source: *Deploy from a branch* → `main` / `/root`.
Live at `https://aabouzaideg-cloud.github.io/portfolio/`.

**Netlify / Vercel / Cloudflare Pages:** drag the `portfolio` folder in, no build command, no output directory.

## Editing

- **Colours, type, spacing:** all tokens are CSS variables at the top of `assets/styles.css`.
- **Home page content:** edit text directly in `index.html`. Project cards are `<article class="card">` blocks; `data-cat` controls which filter chip shows the card (`systems`, `product`, `builds`, `strategy` — a card can have several).
- **Case studies:** each page in `work/` is standalone. Shared pieces (`.case-hero`, `.case-meta`, `.case-body`, `.stats`, `.figure`, `.pull`) live in `assets/styles.css`.
- **New project:** copy any `work/*.html`, change the content, add a card to `index.html`, and update the `case-next` link at the bottom of the previous project.

## Content sources

- CV: `Abdullah_AbouZaid_Resume_2026.pdf` (copied into `assets/`)
- PlacePilot: marketing brief, competitive positioning and sample-report data
- CRUX: CV entry (BRD, 12 acceptance scenarios, KHDA market sizing)
- ghealth / batman-fit: project READMEs and architecture notes
- Union Insurance: ISA 405 deck figures, capacity model and business case
- Van Cleef & Arpels: MKT 360 report walkthrough and figures

> Note: the PlacePilot page frames the work as product strategy, positioning and go-to-market —
> the artifacts available. Adjust the "Role" line if the actual scope was wider.
