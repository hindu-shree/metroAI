import React, { useEffect, useState } from 'react';
import { api } from '../api';
import {
  GitCompare,
  CheckCircle2,
  Clock,
  UserCheck,
} from 'lucide-react';

export default function DocumentConflictDetectionView({ onNavigate }) {
  const [conflicts, setConflicts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [resolvingId, setResolvingId] = useState(null);

  useEffect(() => {
    loadConflicts();
  }, []);

  const loadConflicts = async () => {
    try {
      setLoading(true);
      const res = await api.getConflicts();
      setConflicts(res.conflicts || []);
    } catch (err) {
      console.error('Failed to load conflicts:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (id, status) => {
    try {
      setResolvingId(id);
      await api.verifyConflict(id, status);
      await loadConflicts();
    } catch (err) {
      alert('Error updating conflict status: ' + err.message);
    } finally {
      setResolvingId(null);
    }
  };

  return (
    <div className="page-container">
      {/* Clean Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#101C35', margin: 0 }}>
            Document Conflict Detection
          </h1>
          <p style={{ color: '#64748B', fontSize: '0.82rem', marginTop: 4, margin: 0 }}>
            Cross-checks operational rules and flags version or instruction discrepancies.
          </p>
        </div>
        <span className="badge badge-warning" style={{ fontSize: '0.74rem' }}>
          Human Verification Active
        </span>
      </div>

      {loading ? (
        <div style={{ padding: '60px 0', textAlign: 'center', color: '#D97706', fontWeight: 600 }}>
          Scanning documents for conflicts...
        </div>
      ) : conflicts.length === 0 ? (
        <div className="metro-card" style={{ textAlign: 'center', padding: '50px 20px', color: '#64748B' }}>
          No document conflicts detected.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {conflicts.map((c) => {
            const isPending = c.status === 'pending_human_verification';
            return (
              <div
                key={c.id}
                className="metro-card"
                style={{
                  borderLeft: `4px solid ${isPending ? '#EF4444' : '#10B981'}`,
                  padding: 20,
                }}
              >
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className="badge badge-danger" style={{ fontSize: '0.7rem' }}>{c.conflict_type}</span>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#101C35', margin: 0 }}>
                      {c.title}
                    </h3>
                  </div>

                  <div>
                    {isPending ? (
                      <button
                        onClick={() => handleVerify(c.id, 'verified')}
                        disabled={resolvingId === c.id}
                        className="btn btn-primary"
                        style={{ padding: '6px 14px', fontSize: '0.76rem' }}
                      >
                        <UserCheck size={14} /> Verify & Accept v{c.doc2_version}
                      </button>
                    ) : (
                      <span style={{ fontSize: '0.78rem', color: '#059669', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
                        <CheckCircle2 size={15} /> Verified
                      </span>
                    )}
                  </div>
                </div>

                {/* Conflict Description */}
                <div style={{ fontSize: '0.82rem', color: '#475569', marginBottom: 14 }}>
                  {c.conflict_description}
                </div>

                {/* Side-by-Side Comparison */}
                <div className="grid-2" style={{ gap: 14 }}>
                  <div style={{ background: '#FFF1F2', padding: 12, borderRadius: 8, border: '1px solid #FFE4E6' }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#BE123C', marginBottom: 4 }}>
                      Document 1 (v{c.doc1_version}) — {c.doc1?.title}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#881337', fontStyle: 'italic' }}>
                      "{c.doc1_text}"
                    </div>
                  </div>

                  <div style={{ background: '#F0FDF4', padding: 12, borderRadius: 8, border: '1px solid #DCFCE7' }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#15803D', marginBottom: 4 }}>
                      Document 2 (v{c.doc2_version}) — {c.doc2?.title}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#14532D', fontStyle: 'italic' }}>
                      "{c.doc2_text}"
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
