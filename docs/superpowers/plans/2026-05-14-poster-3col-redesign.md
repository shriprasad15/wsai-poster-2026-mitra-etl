# 3-Column Poster Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the MITRA WSAI 2026 poster from a 2-column A0 text-heavy layout to a 3-column A1 diagram-driven layout with Charcoal/Gold theme, numbered sections, and self-explanatory illustrations.

**Architecture:** The poster is a single LaTeX file (`main.tex`) using the Gemini beamer poster theme. The color theme (`beamercolorthemeseagull.sty`) is overridden for Charcoal/Gold. Three diagrams are created via draw.io MCP, exported as SVG, converted to PDF, and embedded via `\includegraphics`. The 3-column layout uses three `\colwidth` columns separated by `\sepwidth` gutters.

**Tech Stack:** LaTeX (beamerposter, beamer, tcolorbox), draw.io MCP for diagrams, cairosvg for SVG→PDF conversion, biber for references.

---

### Task 1: Update Color Theme to Charcoal/Gold

**Files:**
- Modify: `beamercolorthemeseagull.sty`
- Modify: `beamerthemegemini.sty` (title font size)
- Modify: `custom-defs.tex` (add shadow card box style)

- [ ] **Step 1: Override beamer colors in `beamercolorthemeseagull.sty`**

Replace the headline, block title, and block body colors with Charcoal/Gold:

```latex
% beamercolorthemeseagull.sty — replace lines 38-56 with:

\definecolor{charcoal}{RGB}{45, 55, 72}
\definecolor{gold}{RGB}{214, 158, 46}
\definecolor{lightgold}{RGB}{254, 243, 199}
\definecolor{cardgray}{RGB}{249, 250, 251}

% Headline
\setbeamercolor{headline}{fg=white,bg=charcoal}
\setbeamercolor{headline title}{fg=white}
\setbeamercolor{headline author}{fg=white}
\setbeamercolor{headline institute}{fg=white!80!charcoal}
\setbeamercolor{headline rule}{bg=gold}

% Blocks
\setbeamercolor*{block title}{fg=charcoal,bg=gold}
\setbeamercolor*{block body}{fg=black,bg=cardgray}
\setbeamercolor*{block alerted title}{fg=white,bg=red!70}
\setbeamercolor*{block alerted body}{fg=black,bg=red!5}
\setbeamercolor*{block example title}{fg=white,bg=charcoal!80}
\setbeamercolor*{block example body}{fg=black,bg=charcoal!5}
```

- [ ] **Step 2: Shrink title font in `beamerthemegemini.sty`**

Change line 22 from:
```latex
\setbeamerfont{headline title}{size=\Huge,series=\bfseries}
```
to:
```latex
\setbeamerfont{headline title}{size=\LARGE,series=\bfseries}
```

- [ ] **Step 3: Add shadow card tcolorbox style in `custom-defs.tex`**

Append after the existing tcolorbox definitions (after line 196):

```latex
%%% Shadow Card Box for poster sections
\newtcolorbox{shadowcard}{
  enhanced,
  colback=white,
  colframe=charcoal!20,
  boxrule=0.5pt,
  arc=4pt,
  shadow={2pt}{-2pt}{0pt}{black!15},
  left=6pt,right=6pt,top=4pt,bottom=4pt
}
%%% Gold Badge Box for callout pills
\newtcbox{\badge}[1][gold]{on line,
  arc=10pt,colback=#1!15!white,colframe=#1!70!black,
  before upper={\rule[-3pt]{0pt}{10pt}},boxrule=0.8pt,
  boxsep=0pt,left=8pt,right=8pt,top=2pt,bottom=2pt,
  fontupper=\bfseries\small}
```

- [ ] **Step 4: Compile to verify theme**

```bash
cd "/research/WSAI Poster May 18/Research_Poster_Final"
pdflatex -interaction=nonstopmode main.tex 2>&1 | grep -E "^!|Overfull|Output written"
```

Expected: Compiles (may overflow — that's fine, layout comes in Task 3).

- [ ] **Step 5: Commit**

```bash
git add beamercolorthemeseagull.sty beamerthemegemini.sty custom-defs.tex
git commit -m "feat: update theme to Charcoal/Gold with shadow cards"
```

---

### Task 2: Create S2 Overview Diagram via draw.io

**Files:**
- Create: `overview_diagram.svg` (via draw.io export)
- Create: `overview_diagram.pdf` (via cairosvg)

- [ ] **Step 1: Create the overview diagram via draw.io MCP**

Use `mcp__drawio__open_drawio_xml` to create a diagram showing:

**Left region — Data Contributors:**
- Physicist icons (Analysis Group 1, 2, 3) with LaTeX/HTML document icons flowing in
- Shifter/operator icons with HTML guide icons flowing in
- Label: "Analysis documents: physics analysis notes from CMS working groups, stored in databases with web interfaces" (from NeurIPS paper)
- Label: "Shifter documents: CMS detector shift procedures, on-call instructions, DQM monitoring guides"

**Center — MITRA System block:**
- Shows: raw data → parsed → formatted → stored in DB

**Right region — Query Flow:**
- User icon asking query
- Branch into "Analysis mode" / "Shifter mode"
- Three query type cards spread spatially:
  - Comparison badge (gold): "Compare signal selection in Analysis A vs B"
  - Discovery badge (blue): "What analyses study dark matter with mono-jet signatures?"
  - Summary badge (green): "Summarize background estimation in Analysis A"

Light theme, diverse draw.io shapes (AWS/Cisco/MSCAE libraries), white card backgrounds, dark strokes, shadows. Layout uses full canvas spatially (not top-to-bottom).

- [ ] **Step 2: Export SVG from draw.io browser tab**

Save as `overview_diagram.svg` in `Research_Poster_Final/`.

- [ ] **Step 3: Convert SVG to PDF**

```bash
cd "/research/WSAI Poster May 18/Research_Poster_Final"
cairosvg overview_diagram.svg -o overview_diagram.pdf
```

- [ ] **Step 4: Commit**

```bash
git add overview_diagram.svg overview_diagram.pdf
git commit -m "feat: add S2 overview diagram (data flow + query types)"
```

---

### Task 3: Redesign S4 Storage Diagram via draw.io

**Files:**
- Create: `storage_journey.svg` (via draw.io export)
- Create: `storage_journey.pdf` (via cairosvg)

- [ ] **Step 1: Create the storage journey diagram via draw.io MCP**

Redesigned to show the **journey of a document**, not a schema dump:

1. Raw LaTeX/HTML document icon enters
2. Arrow → "Convert to Markdown" (pandoc/BeautifulSoup) block
3. Arrow → "Tag with YAML frontmatter" (analysis_id / shifter_id) block
4. Arrow splits into two paths:
   - Upper path → "Parent Section" (full paragraph) → SQLite icon (meta_store.db)
   - Lower path → "Child Chunk" (512 tokens) → "Keyword Enrichment" (Gemma-3 Map-Reduce) → "Embed" (Nomic-Embed 768-dim) → LanceDB icon
5. During retrieval (shown as a separate flow on the right):
   - Query vector → LanceDB search (pre-filtered by analysis_id) → child_uuid found
   - child_uuid → SQLite lookup → parent section fetched → full context assembled
6. Bottom: state_checkpoints.db for GPU preemption recovery

Light theme, white backgrounds, dark strokes, shadows, diverse shapes.

- [ ] **Step 2: Export SVG and convert to PDF**

```bash
cd "/research/WSAI Poster May 18/Research_Poster_Final"
cairosvg storage_journey.svg -o storage_journey.pdf
```

- [ ] **Step 3: Commit**

```bash
git add storage_journey.svg storage_journey.pdf
git commit -m "feat: redesign storage diagram as document journey flow"
```

---

### Task 4: Redesign S4 Pipeline Diagram via draw.io

**Files:**
- Create: `pipeline_journey.svg` (via draw.io export)
- Create: `pipeline_journey.pdf` (via cairosvg)

- [ ] **Step 1: Create the pipeline journey diagram via draw.io MCP**

Redesigned to show the **journey of a query** with data transformation visible at each stage:

1. User question text shown literally (e.g., "What is the Z' boson mass?")
2. → Router box: shows classification output (domain: analysis, type: Discovery, target: analysis_1). Side annotation: probe_database tool (ReAct pattern) for unknown targets. Query rewritten to dense keywords shown.
3. → Retriever box: keywords → 768-dim vector visualization → LanceDB (pre-filtered) → 20 child chunks shown as small cards → expanded to parent sections from SQLite → 20 expanded documents
4. → Grader box: 20 docs → cross-encoder scoring visualization → top-5 highlighted, rest grayed out. Retry arrow back to Retriever if none pass.
5. → Synthesizer box: 5 docs + question → generated answer text shown with citation [Source: file, Section: name]
6. → Final answer output

Light theme, white backgrounds, dark strokes, shadows. Show actual data flowing, not just node names. Clarification/No Results as tiny side annotations only.

- [ ] **Step 2: Export SVG and convert to PDF**

```bash
cd "/research/WSAI Poster May 18/Research_Poster_Final"
cairosvg pipeline_journey.svg -o pipeline_journey.pdf
```

- [ ] **Step 3: Commit**

```bash
git add pipeline_journey.svg pipeline_journey.pdf
git commit -m "feat: redesign pipeline diagram as query journey flow"
```

---

### Task 5: Rewrite main.tex for 3-Column Layout

**Files:**
- Modify: `main.tex` (complete rewrite)

- [ ] **Step 1: Write the complete 3-column main.tex**

The file must implement:

**Header:** Charcoal background, MITRA title (fits 2-3 lines with `\LARGE`), authors, institutes, logos unchanged.

**3-column layout:** Using `\sepwidth = 0.02\paperwidth`, `\colwidth = 0.30\paperwidth` (so 4*0.02 + 3*0.30 = 0.98, with small margins).

**Column 1 (left):**
- S1: "1. Objective/Goal" — short text + badge callouts (Single 16 GB GPU, No Internet Required, Privacy-Preserving, Open-Source Models)
- S2: "2. Overview/Background" — `\includegraphics` of `overview_diagram.pdf` filling most of the block, no paragraph text
- S3: "3. Experiment Setup" — icon cards or compact table with models, infrastructure, dataset, retrieval config

**Column 2 (middle):**
- S4: "4. Methodology & Agentic Pipeline" (~85%) — brief intro sentence, then `\includegraphics` of `storage_journey.pdf`, then `\includegraphics` of `pipeline_journey.pdf`
- S6: "6. Challenges & Future Work" (~15%) — 3-4 compact bullet points

**Column 3 (right):**
- S5: "5. Results" — 5-6 query-answer cards using tcolorbox, each with a query type badge (Comparison/Discovery/Summary), question text, and answer placeholder
- S7: "7. Conclusion" — 3-4 text bullets
- References — tiny font, abbreviated

**Footer:** WSAI Workshop 2026, IIT Madras, email.

**Key LaTeX details:**
- A1 portrait, scale 1.25
- `\setbeamerfont{headline title}{size=\LARGE,series=\bfseries}` (already set in Task 1)
- All section block titles prefixed with number: `\begin{block}{1. Objective/Goal}`
- Badge callouts use `\badge` command from Task 1
- Results cards use custom tcolorbox with query-type accent colors
- Diagrams use `\includegraphics[width=X\linewidth]{file.pdf}`
- References: `\tiny`, negative vspace, minimal bibitemsep

- [ ] **Step 2: Compile and iterate on overflow**

```bash
cd "/research/WSAI Poster May 18/Research_Poster_Final"
rm -f main.aux main.bbl main.bcf main.blg main.run.xml
pdflatex -interaction=nonstopmode main.tex 2>&1 | grep -E "^!|Overfull|Output written"
biber main 2>&1 | tail -1
pdflatex -interaction=nonstopmode main.tex 2>&1 | grep -E "^!|Overfull|Output written"
pdflatex -interaction=nonstopmode main.tex 2>&1 | grep -E "^!|Overfull|Output written"
```

Expected: No overflow. If overflow exists, adjust image widths and text until it fits.

- [ ] **Step 3: Commit**

```bash
git add main.tex
git commit -m "feat: rewrite poster as 3-column A1 Charcoal/Gold layout"
```

---

### Task 6: Final Assembly and Push

**Files:**
- All files from previous tasks

- [ ] **Step 1: Full clean build and verify**

```bash
cd "/research/WSAI Poster May 18/Research_Poster_Final"
rm -f main.aux main.bbl main.bcf main.blg main.run.xml
pdflatex -interaction=nonstopmode main.tex 2>&1 | grep -E "^!|Overfull|Output written"
biber main 2>&1 | tail -1
pdflatex -interaction=nonstopmode main.tex 2>&1 | grep -E "^!|Overfull|Output written"
pdflatex -interaction=nonstopmode main.tex 2>&1 | grep -E "^!|Overfull|Output written"
```

Expected: `Output written on main.pdf` with no Overfull warnings.

- [ ] **Step 2: Verify PDF visually**

Open `main.pdf` and check:
- Title fits in 2-3 lines
- Charcoal/Gold theme applied
- All 7 sections numbered and readable
- Diagrams crisp (vector PDF)
- No overflow, no blank spaces
- Results cards look captivating
- Reader flow is natural: Col1 → Col2 → Col3

- [ ] **Step 3: Push to GitHub**

```bash
cd "/research/WSAI Poster May 18/Research_Poster_Final"
git push origin main
```
