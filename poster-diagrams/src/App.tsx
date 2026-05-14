import React, { useState } from 'react';
import OverviewDiagram from './diagrams/OverviewDiagram';
import StorageDiagram from './diagrams/StorageDiagram';
import PipelineDiagram from './diagrams/PipelineDiagram';

function App() {
  const [active, setActive] = useState<'overview' | 'storage' | 'pipeline'>('overview');

  const handleExport = () => {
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

  return (
    <div style={{ background: '#f7fafc', minHeight: '100vh', padding: 20 }}>
      <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        {(['overview', 'storage', 'pipeline'] as const).map(d => (
          <button
            key={d}
            onClick={() => setActive(d)}
            style={{
              padding: '8px 20px',
              background: active === d ? '#2D3748' : '#E2E8F0',
              color: active === d ? '#fff' : '#2D3748',
              border: 'none',
              borderRadius: 6,
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {d.charAt(0).toUpperCase() + d.slice(1)}
          </button>
        ))}
        <button
          onClick={handleExport}
          style={{
            padding: '8px 20px',
            background: '#D69E2E',
            color: '#fff',
            border: 'none',
            borderRadius: 6,
            fontSize: 14,
            fontWeight: 600,
            cursor: 'pointer',
            marginLeft: 'auto',
          }}
        >
          Export SVG
        </button>
      </div>
      <div id="diagram-container" style={{ background: '#fff', borderRadius: 8, padding: 20, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
        {active === 'overview' && <OverviewDiagram />}
        {active === 'storage' && <StorageDiagram />}
        {active === 'pipeline' && <PipelineDiagram />}
      </div>
    </div>
  );
}

export default App;
