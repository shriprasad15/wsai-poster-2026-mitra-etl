# MITRA Poster Redesign: 3-Column A1 Layout

## Summary

Complete redesign of the WSAI 2026 poster from a 2-column A0 layout to a 3-column A1 layout. The poster shifts from text-heavy to diagram-driven, with numbered sections guiding the reader through a clear narrative. Two new diagrams are created via draw.io, and existing diagrams are redesigned for self-explanatory clarity.

## Theme

- **Primary**: Charcoal/Gold (header #2d3748, section titles #d69e2e, white card backgrounds)
- **Fallback 1**: Deep Blue/Teal (header #1a365d, teal accents)
- **Fallback 2**: Current red/seagull theme
- **Card styling**: White backgrounds, subtle drop shadows, rounded corners ("floating card" effect)
- **Paper size**: A1 portrait, scale 1.25
- **Section numbering**: All sections numbered (1-7) for reader flow

## Layout

```
┌──────────────────────────────────────────────────────┐
│  [IIT Logo]        TITLE + AUTHORS          [WSAI]   │
│              Charcoal header bar (#2d3748)            │
├────────────┬───────────────────┬─────────────────────┤
│            │                   │                     │
│ S1: Goal/  │ S4: Methodology   │ S5: Results         │
│ Objective  │  & Agentic        │  (query-answer      │
│            │  Pipeline         │   cards: 3 analysis │
│ S2: Over-  │  (~85% of col)    │   + 2-3 shifter,    │
│ view/      │  - Storage flow   │   all 3 query types) │
│ Background │    diagram        │                     │
│ (large     │  - Pipeline flow  │                     │
│ illustra-  │    diagram        │                     │
│ tive       │                   │                     │
│ diagram)   │                   │                     │
│            │ S6: Challenges    │ S7: Conclusion      │
│ S3: Exper- │  & Future Work    │  (text bullets)     │
│ iment      │  (~15% of col)    │                     │
│ Setup      │                   │ References          │
│            │                   │  (footnotes/above   │
│            │                   │   footer)           │
└────────────┴───────────────────┴─────────────────────┘
│              FOOTER: WSAI 2026, IIT Madras, email    │
└──────────────────────────────────────────────────────┘
```

Reader flow: Column 1 top-to-bottom (S1→S2→S3), then Column 2 (S4→S6), then Column 3 (S5→S7→Refs).

## Section Details

### S1: Objective/Goal

**Purpose**: 10-second hook. Anyone looking at the poster understands what MITRA does and why.

**Content** (minimal text):
- Large physics collaborations (CMS, ~4000 scientists, 200+ working groups) produce vast documentation
- Knowledge is siloed across groups; finding information takes weeks
- Keyword search fails on physics jargon
- MITRA: an on-premise RAG system providing instant, cited answers

**Visual callout badges** (gold-bordered pill shapes or icon cards):
- "Single 16 GB GPU"
- "No Internet Required (On-Premise)"
- "Privacy-Preserving"
- "Fully Open-Source Models"

**No diagrams** in this section; text + badges only.

### S2: Overview/Background

**Purpose**: Illustrative overview of the entire system at a high level. One large diagram using the full column width, laid out spatially (not top-to-bottom).

**Diagram content** (created via draw.io):

Left region — Data Contributors:
- Physicist/analyst icons (Analysis Group 1, 2, 3...) uploading LaTeX/HTML documents
- Shifter/operator icons uploading HTML shift guides
- Other engineers/contributors
- All arrows flow into a central "MITRA System" block (raw data parsed, formatted, stored)

Right region — Query Flow:
- User icon asking a natural-language query
- Query branches into "Analysis mode" or "Shifter mode"
- Under each mode, three query type cards spread spatially:
  - **Comparison**: e.g., "Compare the signal selection in Analysis A vs B"
  - **Discovery**: e.g., "What analyses study dark matter with mono-jet signatures?"
  - **Summary**: e.g., "Summarize the background estimation in Analysis A"

**Inline labels explain**:
- What analysis data is: physics measurement notes in LaTeX/HTML from CMS working groups, stored in databases with web interfaces (per NeurIPS paper)
- What shifter data is: CMS detector shift procedures, on-call instructions, DQM monitoring guides, checklists, troubleshooting documentation

**No paragraph text**; the diagram carries all explanation through labels and annotations.

### S3: Experiment Setup

**Purpose**: Compact listing of all models, configs, specs. Icons/cards preferred, table as fallback.

**Content**:

Models & Tools:
- LLM (Router + Synthesizer): Gemma-3-4b-it (4-bit quantized)
- Embedder: Nomic-Embed-Text-v1.5 (768-dim)
- Reranker: BGE-Reranker-v2-m3 (cross-encoder)
- Vector DB: LanceDB
- Relational DB: SQLite
- Orchestration: LangGraph

Infrastructure:
- GPU: NVIDIA Tesla T4 (15 GB VRAM)
- Backend: FastAPI (streaming response)
- Frontend: React

Dataset:
- Analysis documents: physics analysis notes from CMS working groups, stored in databases with web interfaces, downloaded and processed from LaTeX and HTML sources
- Shifter documents: CMS detector shift procedures, on-call instructions, DQM monitoring guides

Retrieval Config:
- Top-20 candidates from LanceDB, top-5 after reranking
- Max 2 query-rewrite retries
- Two-pass Map-Reduce keyword enrichment (10 entities/chunk pass 1, 30 consolidated pass 2)

### S4: Methodology & Agentic Pipeline

**Purpose**: Core technical section. ~85% of middle column. Two stacked diagrams, minimal surrounding text. Diagrams must be self-explanatory.

**Diagram 1 (top): Hierarchical Storage — Document Journey**

Redesigned to show the journey of a document, not a schema dump:
- Raw LaTeX/HTML document enters
- Converted to Markdown (pandoc/BeautifulSoup)
- Tagged with YAML frontmatter (analysis_id or shifter_id)
- Split into Parent Section (full paragraph, stored in SQLite) and Child Chunks (512 tokens, embedded into LanceDB as 768-dim vectors)
- Keyword enrichment step: Gemma-3 extracts physics entities, prepends to child text
- During retrieval: child found via vector search → parent fetched via child_uuid bridge → full context assembled
- State checkpointer: LangGraph saves node state to SQLite for GPU preemption recovery

The "why" of parent-child split is built into the visual flow, not explained in separate text.

**Diagram 2 (below): Agentic Pipeline — Query Journey**

Redesigned to show the journey of a query with data transformation visible:
- User question text enters
- Router: question text → classified (domain + type) → target analysis_id resolved (via probe_database tool or semantic catalog) → query rewritten into dense keywords
- Retriever: keywords → 768-dim vector → top-20 child chunks from LanceDB (pre-filtered) → each expanded to full parent + siblings from SQLite → 20 expanded documents
- Grader: 20 documents → cross-encoder scoring → top-5 relevant documents (or retry loop with rewritten query)
- Synthesizer: 5 documents + question → cited answer with [Source: file, Section: name] references
- Show data at each stage, not just node descriptions

Side branches (Clarification, No Results) shown as small annotations, not full boxes.

Both diagrams created via draw.io MCP with diverse shapes from provider libraries (AWS, Cisco, MSCAE), light theme, proper alignment, shadows.

### S5: Results

**Purpose**: Captivating showcase of query-answer examples. Must draw attention.

**Content**: 5-6 query-answer cards:
- 3 analysis queries (one each of Comparison, Discovery, Summary type)
- 2-3 shifter queries (covering the three types)

**Each card shows**:
- Query type badge (color-coded: e.g., gold for Comparison, blue for Discovery, green for Summary)
- The question text
- The answer text (placeholder for now)

**No metrics table**. Pure query-answer demonstration.

**Visual treatment**: Cards with type-specific accent colors, clean typography, possibly alternating light/dark card backgrounds for visual rhythm.

### S6: Challenges & Future Work

**Purpose**: Brief. ~15% of middle column.

**Content**:
- Multimodal retrieval (plots, tables, figures via vision-language models)
- Generalisation beyond physics (legal, biomedical, enterprise knowledge bases)
- vLLM/llama.cpp for concurrent-user throughput
- Any challenges encountered (VRAM constraints, LLM reliability, etc.)

### S7: Conclusion

**Purpose**: Brief text bullets summarising key takeaways.

**Content** (3-4 bullets):
- On-premise, privacy-preserving RAG feasible on commodity GPU
- LangGraph provides fault-tolerant agentic orchestration
- Hierarchical storage eliminates cross-analysis contamination
- Single deployment serves both analysis and operational queries

### References

Small footnote-style block, either above footer or bottom of column 3. Abbreviated entries, tiny font. Only cited works (7 entries).

## Diagrams to Create (via draw.io MCP)

1. **S2 Overview diagram**: Large illustrative diagram showing data contributors, MITRA system, query flow with three query types and examples
2. **S4 Storage Journey diagram**: Redesigned storage flow showing document transformation journey
3. **S4 Pipeline Journey diagram**: Redesigned pipeline flow showing query transformation journey

All diagrams: light theme, diverse draw.io shapes (AWS/Cisco/MSCAE libraries), proper alignment, shadows, self-explanatory labels. Export as SVG, convert to PDF for LaTeX embedding.

## LaTeX Implementation

- New 3-column layout (modify `\colwidth` and `\sepwidth`)
- Custom beamer theme overrides for Charcoal/Gold color scheme
- Section numbering in block titles
- Card-style blocks with shadow effect (via tcolorbox or custom beamer styling)
- All diagrams as vector PDF includes
- A1 portrait, scale 1.25

## Files to Modify/Create

- `main.tex` — complete rewrite for 3-column layout
- `beamerthemegemini.sty` or `custom-defs.tex` — theme color overrides
- `refs.bib` — no changes needed
- 3 new diagram files (SVG source + PDF converted) via draw.io MCP
