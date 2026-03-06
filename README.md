# IQVIA Shopper Intelligence Prototype

A static HTML prototype for pharmacy-level shopper longitudinal insights, similar to Quantium Q-Checkout and Dunnhumby. Built for the Australian health & beauty retail pharmacy sector.

## Run from GitHub

1. **Clone the repository:**
   ```bash
   git clone https://github.com/SJIQ/Mockups.git
   cd Mockups
   ```

2. **Start a local server** (see Quick Start below).

3. **Open** http://localhost:8080 in your browser.

## Quick Start

**Important:** Charts require a local web server. Opening `index.html` directly (file://) may show empty chart areas due to browser security restrictions.

1. Run a local server from this folder:
   - **Option A:** Double-click `serve.bat` (uses Python or npx serve)
   - **Option B:** Run `npx serve -l 8080` in a terminal
   - **Option C:** Run `python -m http.server 8080` in a terminal
2. Open http://localhost:8080 in your browser (Chrome, Edge, or Firefox recommended).

## Modules

- **Gains & Loss** — Identify where growth is coming from; understand shopper spend shifts between brands and categories.
- **Customer Cross Shop** — Unlock recruitment and portfolio expansion opportunities.
- **Segment Profiling** — Target the right shoppers with the right propositions.
- **Trial & Repeat** — Measure whether new products and promotions drive lasting behaviour change.
- **Repertoire** — Understand your brand's true role in the shopper's basket.
- **Loyalty** — Grow value through deeper shopper relationships.
- **Product Substitutability** — Make confident range and delisting decisions.

## Tech Stack

- Static HTML/CSS/JavaScript
- Tailwind CSS (CDN)
- ApexCharts (CDN)
- Lucide Icons (CDN)

## Data

Mock data uses realistic Australian pharmacy categories and brands (e.g. Nurofen, Panadol, Blackmores, Swisse, Cetaphil). Data is synthetic and for demonstration only.

## Testing

Run the basic structure test (PowerShell):

```powershell
.\test-basic.ps1
```

This validates file structure, HTML placeholders, mock data keys, and CDN dependencies. For full browser testing, open `index.html` (or serve via `npx serve`) and navigate through all modules.
