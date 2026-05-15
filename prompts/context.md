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
- **7 numbered sections**: Objective (col1), Overview (col1), Experiment Setup (col1), Methodology & Pipeline (col2, 85%), Challenges (col2, 15%), Results (col3), Conclusion + References (col3)
- **3 SVG diagrams** created via React app (`poster-diagrams/`) at http://localhost:3456
- **Theme**: Charcoal header (#2D3748), Gold accents (#D69E2E), shadow cards, badge pills
- **Logo**: `logos/wsai_logo_nobg.png` (transparent background)

## IMMEDIATE FIXES NEEDED

### 1. Overview Diagram (poster-diagrams/src/diagrams/OverviewDiagram.tsx)
Current viewBox: 600x900 (vertical). Problems:
- **Arrows from Data Contributors to MITRA are a mess** - they overlap and bunch together
- **MITRA box overlaps with "Cited Answer" text**
- **Need cleaner layout**: User top-left, MITRA center, contributors to the right or below. Query classification + 3 types below user
- **All arrows must connect end-to-end** with visible arrowheads, no overlaps
- Use diverse shapes for MITRA box (not just rectangle)

### 2. Storage Diagram (poster-diagrams/src/diagrams/StorageDiagram.tsx)
Current viewBox: 600x750 (vertical). Issues:
- **Retrieval section needs 2-column layout**: Left: Query Vector → LanceDB Search → child_uuid. Right: SQLite Lookup → Full Context. child_uuid connects left→right
- **SQLite Lookup should be higher** (not at bottom)
- **Missing nodes**: Keyword enrichment (Gemma-3 Map-Reduce) and Embed step (Nomic 768-dim) between Child Chunk and LanceDB

### 3. Pipeline Diagram (poster-diagrams/src/diagrams/PipelineDiagram.tsx)
Current viewBox: 600x950 (vertical). Issues:
- **Retry box overlaps grader score cards** - move further right or below
- **Retry arrow cuts through retriever** - loop on outside (right edge)

### General Diagram Rules
- Portrait orientation (taller than wide), ratio ~0.6-0.8
- Diverse shapes/icons per box
- Bold text (min 10px sub, 12px labels, 14px+ headings)
- Smooth arrows, properly connected, no overlaps
- Shadows on cards
- Colors: Gold=SQLite, Blue=LanceDB, Purple=Router, Green=Synthesizer, Red=retry/bridge

## Key Files
- `main.tex` - poster LaTeX source
- `abstract.tex` - standalone abstract
- `refs.bib` - 7 bibliography entries
- `beamercolorthemeseagull.sty` - Charcoal/Gold colors
- `beamerthemegemini.sty` - title font
- `custom-defs.tex` - tcolorbox styles (shadowcard, badge)
- `poster-diagrams/` - React diagram app

## Design Decisions
- No "ReAct" term (not introduced earlier)
- Analysis Mode = purple (#7C3AED), Shifter Mode = rose (#E11D48)
- Query types: Comparison (gold), Discovery (blue), Summary (green) - apply to BOTH modes
- Diagrams self-explanatory (show data transformation, not just node names)
- keepaspectratio on images, height-constrained
- \vfill between blocks for even distribution

## How to Rebuild
```bash
cd "/research/WSAI Poster May 18/Research_Poster_Final"
rm -f main.aux main.bbl main.bcf main.blg main.run.xml
pdflatex -interaction=nonstopmode main.tex && biber main && pdflatex -interaction=nonstopmode main.tex && pdflatex -interaction=nonstopmode main.tex
```

## How to Edit Diagrams
```bash
cd "/research/WSAI Poster May 18/Research_Poster_Final/poster-diagrams"
PORT=3456 npm start  # http://localhost:3456
# Export SVG from each tab, then:
cairosvg overview.svg -o overview.pdf
cairosvg storage_diagram.svg -o storage_diagram.pdf
cairosvg pipeline_diagram.svg -o pipeline_diagram.pdf
```

## Image sizing in main.tex
```latex
\includegraphics[width=\linewidth,height=0.35\textheight,keepaspectratio]{overview.pdf}
\includegraphics[width=\linewidth,height=0.28\textheight,keepaspectratio]{storage_diagram.pdf}
\includegraphics[width=\linewidth,height=0.35\textheight,keepaspectratio]{pipeline_diagram.pdf}
```

## MITRA Implementation (for diagram accuracy)
- Router: `/research/WSAI Poster May 18/MITRA_ETL/src/orchestration/nodes/router.py`
- Retriever: `/research/WSAI Poster May 18/MITRA_ETL/src/orchestration/nodes/retriever.py`
- Pipeline flow: `/research/WSAI Poster May 18/MITRA_ETL/docs/pipeline_flowchart.md`
- Storage: `/research/WSAI Poster May 18/MITRA_ETL/src/embedding/pipeline.py`

## Authors
S Shriprasad (IIT Madras), Ananyaa S (IIT Madras), Abhishikth Mallampalli (UW-Madison), Patanjali SLPSK (IIT Madras)
