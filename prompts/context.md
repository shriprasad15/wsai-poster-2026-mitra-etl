# MITRA Poster Project Context

## What This Is
WSAI 2026 poster presentation for MITRA (Multi-agent Intelligent Text Retrieval and Analysis) - an agentic RAG pipeline for on-premise knowledge access in physics collaborations (CMS @ CERN).

## Repo
- GitHub: https://github.com/shriprasad15/wsai-poster-2026-mitra-etl
- Working dir: `/research/WSAI Poster May 18/Research_Poster_Final/`
- MITRA source code: `/research/WSAI Poster May 18/MITRA_ETL/`
- Original NeurIPS paper: `/research/WSAI Poster May 18/NeurIPS_ML4PS_2025_329.pdf`

## Current State
- **3-column A1 poster** (scale 1.35) with Charcoal/Gold theme
- **7 numbered sections**: Objective, Overview, Experiment Setup (col 1), Methodology & Pipeline (col 2, 85%), Challenges (col 2, 15%), Results (col 3), Conclusion + References (col 3)
- **3 SVG diagrams** created via React app (`poster-diagrams/`):
  - `overview.svg` → `overview.pdf`: system overview (contributors, MITRA, query types)
  - `storage_diagram.svg` → `storage_diagram.pdf`: hierarchical storage document journey
  - `pipeline_diagram.svg` → `pipeline_diagram.pdf`: query processing pipeline (5 steps)
- **Theme**: Charcoal header (#2D3748), Gold accents (#D69E2E), shadow cards, badge pills
- **Logo**: `logos/wsai_logo_nobg.png` (transparent background)

## Key Files
- `main.tex` - the poster LaTeX source
- `abstract.tex` - standalone abstract submission
- `refs.bib` - bibliography (7 entries: mitra2025, langgraph, lancedb, gemma3, nomic, bge, chATLAS)
- `beamercolorthemeseagull.sty` - Charcoal/Gold color overrides
- `beamerthemegemini.sty` - title font override
- `custom-defs.tex` - tcolorbox styles (shadowcard, badge)
- `poster-diagrams/` - React app for diagram editing (run with `PORT=3456 npm start`)

## Design Decisions Made
- **No "ReAct" term** in poster (wasn't introduced in earlier sections)
- **Analysis Mode** = purple (#7C3AED), **Shifter Mode** = rose/pink (#E11D48) - distinct from query type colors
- **Query types**: Comparison (gold), Discovery (blue), Summary (green) - apply to BOTH modes
- **Diagrams are self-explanatory** - show data transformation at each stage, not just node names
- **keepaspectratio** on images, constrained by height to fill vertical space
- **\vfill** between blocks to distribute content evenly across column height
- **References** use `\parencite{}` in Objective and Experiment Setup sections

## What Needs Work
- Diagrams may still be small at A1 print - consider regenerating SVGs with taller aspect ratio in the React app
- Results section has placeholder answers - need real Q&A pairs
- The poster title takes 5 lines at scale 1.35 - could be shortened
- WSAI logo now uses `wsai_logo_nobg.png` (transparent)
- Middle column diagrams: storage (0.28\textheight) + pipeline (0.35\textheight) with keepaspectratio

## How to Rebuild
```bash
cd "/research/WSAI Poster May 18/Research_Poster_Final"
rm -f main.aux main.bbl main.bcf main.blg main.run.xml
pdflatex -interaction=nonstopmode main.tex
biber main
pdflatex -interaction=nonstopmode main.tex
pdflatex -interaction=nonstopmode main.tex
```

## How to Edit Diagrams
```bash
cd "/research/WSAI Poster May 18/Research_Poster_Final/poster-diagrams"
PORT=3456 npm start
# Open http://localhost:3456
# Click Export SVG to download
# Then convert: cairosvg diagram.svg -o diagram.pdf
```

## Authors
S Shriprasad (IIT Madras), Ananyaa S (IIT Madras), Abhishikth Mallampalli (UW-Madison), Patanjali SLPSK (IIT Madras)
