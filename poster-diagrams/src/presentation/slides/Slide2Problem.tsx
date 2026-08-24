import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

// Animated silo — docs piling up, fragmented
const SiloAnim = ({ color, label }: { color: string; label: string }) => {
  const [count, setCount] = useState(1);
  useEffect(() => {
    const t = setInterval(() => setCount(c => c < 4 ? c + 1 : 1), 700);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {[...Array(4)].map((_, i) => (
          <motion.div key={i}
            animate={{ opacity: i < count ? 1 : 0.12, x: i < count ? 0 : 6 }}
            transition={{ duration: 0.3 }}
            style={{ width: 44, height: 10, borderRadius: 3, background: i < count ? color : 'rgba(255,255,255,0.1)', boxShadow: i < count ? `0 0 6px ${color}60` : 'none' }}
          />
        ))}
      </div>
      <span style={{ fontSize: '0.6rem', color, fontWeight: 700, marginTop: 4 }}>{label}</span>
    </div>
  );
};

// Keyword search failing animation
const SearchFailAnim = () => {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setPhase(p => (p + 1) % 3), 900);
    return () => clearInterval(t);
  }, []);
  const queries = ['"Z boson mass"', '"HEM strategy"', '"CaloL1 mask"'];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <motion.div key={phase}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: '#90CDF4', background: 'rgba(144,205,244,0.08)', padding: '4px 10px', borderRadius: 6 }}
      >
        🔍 {queries[phase]}
      </motion.div>
      <motion.div
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 0.9, repeat: Infinity }}
        style={{ fontSize: '0.7rem', color: '#FC8181', fontWeight: 700 }}
      >
        ✗ No results found
      </motion.div>
    </div>
  );
};

const challenges = [
  {
    title: 'Fragmented Data Silos',
    desc: 'Information scattered across incompatible silos — images, text, emails, chat logs, PDFs',
    color: '#F6AD55',
    Anim: () => (
      <div style={{ display: 'flex', gap: 14, alignItems: 'flex-end', marginTop: 10 }}>
        <SiloAnim color="#F6AD55" label="Docs" />
        <SiloAnim color="#90CDF4" label="Emails" />
        <SiloAnim color="#68D391" label="Logs" />
      </div>
    ),
  },
  {
    title: 'Keyword Search Fails',
    desc: 'Physics jargon, equations, and cross-document concepts are invisible to standard search',
    color: '#FC8181',
    Anim: SearchFailAnim,
  },
  {
    title: 'On-Premise Constraint',
    desc: 'Must work without internet to preserve integrity of users and CMS collaboration',
    color: '#68D391',
    Anim: () => {
      const [locked, setLocked] = useState(true);
      useEffect(() => {
        const t = setInterval(() => setLocked(l => !l), 1200);
        return () => clearInterval(t);
      }, []);
      return (
        <motion.div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 10 }}>
          <motion.div animate={{ scale: locked ? [1, 1.1, 1] : 1 }} transition={{ duration: 0.4 }}
            style={{ fontSize: '2rem' }}>{locked ? '🔒' : '🌐'}</motion.div>
          <motion.span key={String(locked)} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            style={{ fontSize: '0.7rem', color: locked ? '#68D391' : '#FC8181', fontWeight: 700 }}>
            {locked ? 'Air-gapped ✓' : 'No internet ✓'}
          </motion.span>
        </motion.div>
      );
    },
  },
];

const Slide2Problem = () => (
  <div className="p-slide">
    <div className="p-glow p-glow-gold" />
    <div className="p-glow p-glow-blue" />
    <div className="p-content">

      <motion.h2 className="p-h2"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        style={{ marginBottom: '0.3rem' }}
      >
        The Problem
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="p-card"
        style={{ padding: '16px 24px', marginBottom: '1.6rem' }}
      >
        <p className="p-body">
          Large organisations hold information in different{' '}
          <strong style={{ color: '#81E6D9' }}>data silos</strong> — both{' '}
          <strong style={{ color: '#90CDF4' }}>structured</strong> (documents, images, presentations) and{' '}
          <strong style={{ color: '#F6AD55' }}>unstructured</strong> (emails, chats).
          CMS (~<strong style={{ color: '#fff' }}>4,000 scientists</strong>, 200+ working groups) produces vast documentation
          that remains underutilised because keyword search fails on physics jargon.
        </p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {challenges.map((c, i) => (
          <motion.div key={c.title}
            initial={{ opacity: 0, y: 50, scale: 0.93 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.35 + i * 0.15, duration: 0.5 }}
            whileHover={{ scale: 1.03, borderColor: c.color }}
            className="p-card"
            style={{ padding: '24px', borderColor: `${c.color}40` }}
          >
            <h3 className="p-h3" style={{ color: c.color, marginBottom: '8px' }}>{c.title}</h3>
            <p className="p-small">{c.desc}</p>
            <c.Anim />
          </motion.div>
        ))}
      </div>

    </div>
  </div>
);

export default Slide2Problem;
