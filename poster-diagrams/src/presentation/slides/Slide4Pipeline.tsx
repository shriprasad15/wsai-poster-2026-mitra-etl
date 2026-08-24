import { motion } from 'framer-motion';
import StorageDiagram from '../../diagrams/StorageDiagram';
import QueryTypesDiagram from '../../diagrams/QueryTypesDiagram';

const CONFIG = [
  { key: 'LLM',       val: 'Gemma-3-4b-it (4-bit)' },
  { key: 'Embedder',  val: 'Nomic-Embed-v1.5 (768-dim)' },
  { key: 'Reranker',  val: 'BGE-Reranker-v2-m3' },
  { key: 'GPU',       val: 'Tesla T4 · 15 GB VRAM' },
  { key: 'Storage',   val: 'LanceDB + SQLite' },
  { key: 'Stack',     val: 'LangGraph · FastAPI · React' },
  { key: 'Retrieval', val: 'Top-20 → top-5 reranked; 2 retries' },
];

const STEPS = [
  { icon: '🔀', label: 'Router',      color: '#D69E2E', desc: 'Classifies query type & routes to analysis context' },
  { icon: '🔍', label: 'Retriever',   color: '#90CDF4', desc: 'Top-20 ANN search, filtered by analysis_id' },
  { icon: '📊', label: 'Grader',      color: '#68D391', desc: 'BGE reranker → top-5 relevant chunks' },
  { icon: '✨', label: 'Synthesizer', color: '#D6BCFA', desc: 'Gemma-3 MapReduce → cited, grounded answer' },
];

const Slide4Pipeline = () => (
  <div className="p-slide" style={{ paddingTop: 'clamp(48px,6vh,72px)', paddingBottom: 'clamp(32px,4vh,56px)' }}>
    <div className="p-glow p-glow-gold" />
    <div className="p-glow p-glow-blue" />
    <div className="p-content" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>

      <motion.h2 className="p-h2"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        Methodology &amp; Agentic Pipeline
      </motion.h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr 1fr', gap: '16px', flex: 1 }}>

        {/* Left: Query types + storage diagram */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
        >
          <div className="p-card" style={{ padding: '12px 14px' }}>
            <p className="p-section-label">Query Classification</p>
            <QueryTypesDiagram />
          </div>
          <div className="p-card" style={{ padding: '12px 14px', flex: 1 }}>
            <p className="p-section-label">Hierarchical Storage</p>
            <div style={{ transform: 'scale(0.88)', transformOrigin: 'top left', width: '114%' }}>
              <StorageDiagram />
            </div>
          </div>
        </motion.div>

        {/* Middle: Agentic pipeline steps */}
        <motion.div
          className="p-card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, duration: 0.5 }}
          style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}
        >
          <p className="p-section-label">Agentic Pipeline</p>
          {STEPS.map((s, i) => (
            <motion.div key={s.label}
              className="p-step"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.12, duration: 0.38, ease: 'easeOut' }}
              whileHover={{ borderColor: s.color, background: `${s.color}0a` }}
              style={{ borderColor: `${s.color}30` }}
            >
              <span style={{ fontSize: '1.3rem', flexShrink: 0 }}>{s.icon}</span>
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: s.color }}>{s.label}</div>
                <div className="p-small">{s.desc}</div>
              </div>
            </motion.div>
          ))}

          <div className="p-rule" style={{ margin: '8px 0' }} />

          <motion.p className="p-small"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
          >
            Documents → Markdown →{' '}
            <strong style={{ color: '#F6AD55' }}>Parent sections</strong> (SQLite, full-text) +{' '}
            <strong style={{ color: '#90CDF4' }}>Child chunks</strong> (LanceDB, 512 tokens).
            Two-pass MapReduce keyword enrichment via Gemma-3. LangGraph checkpointing for GPU preemption.
          </motion.p>
        </motion.div>

        {/* Right: System config */}
        <motion.div
          className="p-card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.44, duration: 0.5 }}
          style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}
        >
          <p className="p-section-label">System Configuration</p>
          {CONFIG.map((row, i) => (
            <motion.div key={row.key} className="p-config-row"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.08, ease: 'easeOut' }}
            >
              <span className="p-config-key">{row.key}</span>
              <span className="p-config-val">{row.val}</span>
            </motion.div>
          ))}

          <div className="p-rule" style={{ margin: '10px 0 6px' }} />

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}>
            <p className="p-section-label" style={{ marginBottom: 8 }}>Highlights</p>
            {[
              'Hierarchical parent-child storage eliminates cross-analysis context contamination',
              'Single deployment serves both analysis and shifter queries',
              'Fully on-premise — no data leaves the collaboration network',
            ].map((t, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4 + i * 0.1 }}
                style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'flex-start' }}
              >
                <span style={{ color: '#D69E2E', fontWeight: 700, flexShrink: 0, fontSize: '0.75rem' }}>→</span>
                <span className="p-small">{t}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

      </div>
    </div>
  </div>
);

export default Slide4Pipeline;
