import React, { useState } from 'react';
import OverviewDiagram from './diagrams/OverviewDiagram';
import StorageDiagram from './diagrams/StorageDiagram';
import PipelineDiagram from './diagrams/PipelineDiagram';
import QueryTypesDiagram from './diagrams/QueryTypesDiagram';
import PresentationApp from './presentation/PresentationApp';
import { exportMitraPptx } from './slides/exportPptx';

type Tab = 'overview' | 'storage' | 'pipeline' | 'querytypes';

function App() {
  const [mode, setMode] = useState<'diagrams' | 'presentation'>('diagrams');
  const [active, setActive] = useState<Tab>('overview');
  const [exporting, setExporting] = useState(false);

  if (mode === 'presentation') {
    return <PresentationApp onBack={() => setMode('diagrams')} />;
  }

  const handleExportSvg = () => {
    const svg = document.querySelector('#diagram-container svg');
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([svgData], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${active}_diagram.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportPptx = async () => {
    setExporting(true);
    try { await exportMitraPptx(); } finally { setExporting(false); }
  };

  return (
    <div style={{ background: '#f7fafc', minHeight: '100vh', padding: 20 }}>
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        {(['overview', 'storage', 'pipeline', 'querytypes'] as Tab[]).map(d => (
          <button key={d} onClick={() => setActive(d)} style={{
            padding: '8px 18px',
            background: active === d ? '#2D3748' : '#E2E8F0',
            color: active === d ? '#fff' : '#2D3748',
            border: 'none', borderRadius: 6, fontSize: 13,
            fontWeight: 600, cursor: 'pointer',
          }}>
            {d.charAt(0).toUpperCase() + d.slice(1)}
          </button>
        ))}

        {/* Presentation mode button */}
        <button onClick={() => setMode('presentation')} style={{
          padding: '8px 18px', background: '#1A202C', color: '#D69E2E',
          border: '1.5px solid #D69E2E', borderRadius: 6, fontSize: 13,
          fontWeight: 700, cursor: 'pointer',
        }}>
          🎞 Presentation
        </button>

        <button onClick={handleExportSvg} style={{
          padding: '8px 18px', background: '#D69E2E', color: '#fff',
          border: 'none', borderRadius: 6, fontSize: 13,
          fontWeight: 600, cursor: 'pointer',
        }}>
          Export SVG
        </button>

        <button onClick={handleExportPptx} disabled={exporting} style={{
          padding: '8px 18px',
          background: exporting ? '#718096' : '#2D3748', color: '#fff',
          border: 'none', borderRadius: 6, fontSize: 13,
          fontWeight: 600, cursor: exporting ? 'not-allowed' : 'pointer',
        }}>
          {exporting ? 'Generating…' : '⬇ Export PPTX'}
        </button>
      </div>

      <div id="diagram-container" style={{
        background: '#fff', borderRadius: 8, padding: 20,
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
      }}>
        {active === 'overview'   && <OverviewDiagram />}
        {active === 'storage'    && <StorageDiagram />}
        {active === 'pipeline'   && <PipelineDiagram />}
        {active === 'querytypes' && <QueryTypesDiagram />}
      </div>
    </div>
  );
}

export default App;
