import React, { useEffect, useState } from 'react';
import { api } from '../api';
import {
  Lightbulb,
  Repeat,
  MapPin,
  ShieldCheck,
  FileText,
  Sparkles,
} from 'lucide-react';

export default function HiddenKnowledgeDiscoveryView({ onNavigate }) {
  const [discoveries, setDiscoveries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDiscoveries();
  }, []);

  const loadDiscoveries = async () => {
    try {
      setLoading(true);
      const res = await api.getHiddenKnowledge();
      setDiscoveries(res.discoveries || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      {/* Clean Header */}
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#101C35', margin: 0 }}>
          Hidden Knowledge Discovery
        </h1>
        <p style={{ color: '#64748B', fontSize: '0.82rem', marginTop: 4, margin: 0 }}>
          Identifies recurring failure patterns across stations and recommends preventive actions.
        </p>
      </div>

      {loading ? (
        <div style={{ padding: '60px 0', textAlign: 'center', color: '#27C6B5', fontWeight: 600 }}>
          Analyzing recurring patterns...
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {discoveries.map((d) => (
            <div
              key={d.id}
              className="metro-card"
              style={{
                borderLeft: '4px solid #27C6B5',
                padding: 20,
              }}
            >
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                    <span className="badge badge-teal" style={{ fontSize: '0.68rem' }}>
                      <Repeat size={11} /> {d.recurrence_count} Recurrences
                    </span>
                    <span
                      className="badge"
                      style={{
                        background: d.risk_level === 'High' ? '#FEF2F2' : '#FFFBEB',
                        color: d.risk_level === 'High' ? '#DC2626' : '#B45309',
                        fontSize: '0.68rem',
                      }}
                    >
                      {d.risk_level} Risk
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#101C35', margin: 0 }}>
                    {d.pattern_title}
                  </h3>
                  <div style={{ fontSize: '0.78rem', color: '#0F766E', fontWeight: 600 }}>
                    Equipment: {d.equipment}
                  </div>
                </div>

                <button
                  onClick={() => onNavigate('ask-ai', `How do we prevent ${d.pattern_title}?`)}
                  className="btn btn-outline"
                  style={{ padding: '6px 12px', fontSize: '0.74rem' }}
                >
                  <Sparkles size={13} color="#27C6B5" /> AI Analysis
                </button>
              </div>

              {/* Stations */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
                <span style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 600 }}>Locations:</span>
                {d.stations_involved?.map((stn, sIdx) => (
                  <span key={sIdx} className="badge badge-neutral" style={{ fontSize: '0.68rem' }}>
                    {stn}
                  </span>
                ))}
              </div>

              {/* Insight */}
              <div style={{ background: '#F8FAFC', padding: 12, borderRadius: 8, marginBottom: 10, fontSize: '0.82rem', color: '#334155' }}>
                <strong>Finding:</strong> {d.discovery_insight}
              </div>

              {/* Preventive Protocol */}
              <div style={{ background: '#ECFDF5', padding: 12, borderRadius: 8, marginBottom: 12, border: '1px solid #A7F3D0' }}>
                <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#065F46', marginBottom: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
                  <ShieldCheck size={14} /> Preventive Action:
                </div>
                <p style={{ fontSize: '0.82rem', color: '#064E3B', margin: 0 }}>
                  {d.recommended_prevention}
                </p>
              </div>

              {/* Supporting Docs */}
              {d.supporting_docs && d.supporting_docs.length > 0 && (
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <span style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 600 }}>Reports:</span>
                  {d.supporting_docs.map((doc) => (
                    <button
                      key={doc.id}
                      onClick={() => onNavigate('summarization', doc.id)}
                      style={{
                        background: '#FFFFFF',
                        border: '1px solid #CBD5E1',
                        borderRadius: 6,
                        padding: '3px 8px',
                        fontSize: '0.72rem',
                        color: '#101C35',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 4,
                      }}
                    >
                      <FileText size={11} color="#0F766E" />
                      <span>{doc.title}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
