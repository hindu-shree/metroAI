import React, { useEffect, useState } from 'react';
import { api } from '../api';
import {
  BrainCircuit,
  Search,
  Wrench,
  AlertTriangle,
  FileText,
  Lightbulb,
  ExternalLink,
} from 'lucide-react';

export default function IntelligentDocumentMemoryView({ onNavigate }) {
  const [memories, setMemories] = useState([]);
  const [searchVal, setSearchVal] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMemories();
  }, []);

  const loadMemories = async (query = '') => {
    try {
      setLoading(true);
      const res = await api.getDocumentMemory(query);
      setMemories(res.memories || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    loadMemories(searchVal);
  };

  const QUICK_FILTERS = ['Escalator', 'CBTC', 'Inverter'];

  return (
    <div className="page-container">
      {/* Clean Header */}
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#101C35', margin: 0 }}>
          Intelligent Document Memory
        </h1>
        <p style={{ color: '#64748B', fontSize: '0.82rem', marginTop: 4, margin: 0 }}>
          Connects historical incidents with verified root causes, engineering solutions, and governing SOPs.
        </p>
      </div>

      {/* Clean Search Card */}
      <div className="metro-card" style={{ padding: '16px 20px', marginBottom: 20 }}>
        <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={16} color="#94A3B8" style={{ position: 'absolute', left: 14, top: 12 }} />
            <input
              type="text"
              placeholder="Search previous incidents (e.g. 'escalator failure', 'inverter overheating')..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="metro-input"
              style={{ paddingLeft: 38, fontSize: '0.85rem' }}
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ padding: '0 20px', fontSize: '0.82rem' }}>
            Search Memory
          </button>
        </form>

        {/* Quick Filter Chips */}
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <span style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 600 }}>Quick Filter:</span>
          {QUICK_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => {
                setSearchVal(f);
                loadMemories(f);
              }}
              style={{
                background: '#F1F5F9',
                border: '1px solid #E2E8F0',
                padding: '3px 10px',
                borderRadius: 16,
                fontSize: '0.72rem',
                color: '#334155',
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Memory Cards */}
      {loading ? (
        <div style={{ padding: '60px 0', textAlign: 'center', color: '#6D28D9', fontWeight: 600 }}>
          Loading document memory...
        </div>
      ) : memories.length === 0 ? (
        <div className="metro-card" style={{ textAlign: 'center', padding: '50px 20px', color: '#64748B' }}>
          No memory cases found for "{searchVal}".
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {memories.map((m) => (
            <div
              key={m.id}
              className="metro-card"
              style={{
                borderLeft: '4px solid #B7A5F5',
                padding: 20,
              }}
            >
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                    <span className="badge badge-lavender" style={{ fontSize: '0.7rem' }}>Incident Memory</span>
                    <span style={{ fontSize: '0.72rem', color: '#64748B' }}>{m.incident_date}</span>
                  </div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#101C35', margin: 0 }}>
                    {m.incident_title}
                  </h3>
                  <div style={{ fontSize: '0.78rem', color: '#0F766E', fontWeight: 600 }}>
                    Asset: {m.equipment_involved}
                  </div>
                </div>

                <button
                  onClick={() => onNavigate('ask-ai', `Explain the solution for ${m.incident_title}`)}
                  className="btn btn-outline"
                  style={{ padding: '6px 12px', fontSize: '0.74rem' }}
                >
                  Ask AI →
                </button>
              </div>

              {/* Diagnosis Grid */}
              <div className="grid-2" style={{ gap: 12, marginBottom: 12 }}>
                <div style={{ background: '#FFF1F2', padding: 12, borderRadius: 8, border: '1px solid #FFE4E6' }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#BE123C', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <AlertTriangle size={13} /> Root Cause:
                  </div>
                  <p style={{ fontSize: '0.8rem', color: '#881337', margin: 0 }}>
                    {m.root_cause}
                  </p>
                </div>

                <div style={{ background: '#F0FDF4', padding: 12, borderRadius: 8, border: '1px solid #DCFCE7' }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#15803D', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Wrench size={13} /> Resolution:
                  </div>
                  <p style={{ fontSize: '0.8rem', color: '#14532D', margin: 0 }}>
                    {m.resolution}
                  </p>
                </div>
              </div>

              {/* Insight */}
              <div style={{ background: '#FAF5FF', padding: '10px 14px', borderRadius: 8, border: '1px solid #E9D5FF', marginBottom: 12 }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6D28D9', marginBottom: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Lightbulb size={13} /> Operational Insight:
                </div>
                <p style={{ fontSize: '0.82rem', color: '#4C1D95', margin: 0 }}>
                  {m.operational_insight}
                </p>
              </div>

              {/* Connected Docs */}
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 600 }}>Governing Docs:</span>
                {m.related_docs?.map((doc) => (
                  <button
                    key={doc.id}
                    onClick={() => onNavigate('summarization', doc.id)}
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid #CBD5E1',
                      borderRadius: 6,
                      padding: '4px 10px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: '0.74rem',
                      color: '#101C35',
                    }}
                  >
                    <FileText size={12} color="#0F766E" />
                    <span>{doc.title}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
