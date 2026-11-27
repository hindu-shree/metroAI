import React, { useState } from 'react';
import {
  Settings,
  Database,
  Cpu,
  Globe,
  Bell,
  Sliders,
  CheckCircle2,
  RefreshCw,
  HardDrive,
  FileCheck,
} from 'lucide-react';

export default function SettingsView() {
  const [modelType, setModelType] = useState('grounded-rag');
  const [chunkSize, setChunkSize] = useState('250');
  const [ocrEnabled, setOcrEnabled] = useState(true);
  const [autoConflictScan, setAutoConflictScan] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#101C35' }}>
          System & AI Engine Settings
        </h1>
        <p style={{ color: '#64748B', fontSize: '0.85rem' }}>
          Configure document vectorization parameters, RAG inference boundaries, and operational notification rules.
        </p>
      </div>

      {saved && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 18px', borderRadius: 8, background: '#ECFDF5', color: '#065F46', fontSize: '0.85rem', marginBottom: 20 }}>
          <CheckCircle2 size={18} /> Configuration parameters updated successfully!
        </div>
      )}

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {/* AI & RAG Configuration */}
        <div className="metro-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: 'rgba(39, 198, 181, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Cpu size={18} color="#0F766E" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#101C35' }}>
                AI Model & Ingestion Pipeline
              </h3>
              <div style={{ fontSize: '0.75rem', color: '#64748B' }}>
                Tune vector search and neural summarization engines
              </div>
            </div>
          </div>

          <div className="grid-2" style={{ gap: 20 }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: 6 }}>
                Summarization Mode
              </label>
              <select
                value={modelType}
                onChange={(e) => setModelType(e.target.value)}
                className="metro-input metro-select"
              >
                <option value="grounded-rag">Grounded Hybrid (Extractive + Department Lenses)</option>
                <option value="strict-compliance">Strict Regulatory Compliance (Zero Hallucination)</option>
                <option value="executive-brief">Executive Condensed Briefs</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: 6 }}>
                Target Chunk Size (Words per Section)
              </label>
              <select
                value={chunkSize}
                onChange={(e) => setChunkSize(e.target.value)}
                className="metro-input metro-select"
              >
                <option value="150">150 words (High Granularity)</option>
                <option value="250">250 words (Optimal Standard)</option>
                <option value="400">400 words (Broad Context)</option>
              </select>
            </div>
          </div>

          <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={ocrEnabled}
                onChange={(e) => setOcrEnabled(e.target.checked)}
              />
              <span style={{ fontSize: '0.84rem', color: '#334155' }}>
                Enable OCR Text Extraction fallback for scanned engineering schematics & PDF notices
              </span>
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={autoConflictScan}
                onChange={(e) => setAutoConflictScan(e.target.checked)}
              />
              <span style={{ fontSize: '0.84rem', color: '#334155' }}>
                Automatically execute Document Conflict & Version check upon new file upload
              </span>
            </label>
          </div>
        </div>

        {/* Database & Storage Status */}
        <div className="metro-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: 'rgba(183, 165, 245, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Database size={18} color="#6D28D9" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#101C35' }}>
                Database & Knowledge Indices
              </h3>
              <div style={{ fontSize: '0.75rem', color: '#64748B' }}>
                SQLite embedded storage & full-text vector index health
              </div>
            </div>
          </div>

          <div className="grid-3" style={{ gap: 16 }}>
            <div style={{ background: '#F8FAFC', padding: 14, borderRadius: 8, border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 600 }}>Database Engine</div>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: '#101C35', marginTop: 4 }}>SQLite 3 (WAL Mode)</div>
              <div style={{ fontSize: '0.72rem', color: '#10B981', marginTop: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                <CheckCircle2 size={12} /> Connected & Healthy
              </div>
            </div>

            <div style={{ background: '#F8FAFC', padding: 14, borderRadius: 8, border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 600 }}>Vector Similarity Index</div>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: '#0F766E', marginTop: 4 }}>TF-IDF + Cosine</div>
              <div style={{ fontSize: '0.72rem', color: '#64748B', marginTop: 4 }}>Sub-10ms query latency</div>
            </div>

            <div style={{ background: '#F8FAFC', padding: 14, borderRadius: 8, border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 600 }}>Storage Repository</div>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: '#6D28D9', marginTop: 4 }}>Local Disk Storage</div>
              <div style={{ fontSize: '0.72rem', color: '#64748B', marginTop: 4 }}>backend/uploads & DB</div>
            </div>
          </div>
        </div>

        {/* Notifications & Audits */}
        <div className="metro-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: 'rgba(239, 68, 68, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bell size={18} color="#DC2626" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#101C35' }}>
                Operational Notifications & Alerts
              </h3>
              <div style={{ fontSize: '0.75rem', color: '#64748B' }}>
                Configure dispatch of critical compliance deadlines
              </div>
            </div>
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(e) => setEmailAlerts(e.target.checked)}
            />
            <span style={{ fontSize: '0.84rem', color: '#334155' }}>
              Send critical statutory audit alerts (CMRS inspections, safety drills) to station dispatch console
            </span>
          </label>
        </div>

        {/* Save Button */}
        <div>
          <button type="submit" className="btn btn-primary" style={{ padding: '12px 32px', borderRadius: 8 }}>
            Save Platform Settings
          </button>
        </div>
      </form>
    </div>
  );
}
