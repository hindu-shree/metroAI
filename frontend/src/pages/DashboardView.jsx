import React, { useEffect, useState } from 'react';
import { api } from '../api';
import {
  FileText,
  CheckCircle2,
  Clock,
  AlertTriangle,
  GitCompare,
  ArrowRight,
  BrainCircuit,
  BotMessageSquare,
  Upload,
  Layers,
  Shield,
  Wrench,
  Activity,
  Sliders,
  Sparkles,
} from 'lucide-react';

export default function DashboardView({ onNavigate, user }) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeRole, setActiveRole] = useState('Station Controller');

  const ROLES = [
    { id: 'Station Controller', dept: 'Operations', icon: Activity, desc: 'Real-time passenger dispatch, headway, station concourse, and PA announcements' },
    { id: 'Maintenance Engineer', dept: 'Engineering', icon: Wrench, desc: 'Rolling stock overhauls, turnout switches, VVVF inverters, and escalator clearances' },
    { id: 'Safety Officer', dept: 'Safety & Security', icon: Shield, desc: 'CMRS statutory compliance, emergency evacuation SOPs, hazard audits, and conflict resolution' },
    { id: 'Operations Admin', dept: 'Management', icon: Sliders, desc: 'Multi-format ingestion pipeline, OCR readiness, user access control, and knowledge graph' },
  ];

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const data = await api.getDashboardStats();
      setStats(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="page-container" style={{ textAlign: 'center', padding: '60px 0', color: '#27C6B5', fontWeight: 600 }}>
        Loading...
      </div>
    );
  }

  return (
    <div className="page-container">
      {/* Top Action Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div>
          <h1 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#101C35', margin: 0 }}>
            Operations Command Dashboard
          </h1>
          <span style={{ fontSize: '0.78rem', color: '#64748B' }}>
            Multi-Department Knowledge Management & Automated Ingestion System
          </span>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button
            onClick={() => onNavigate('documents')}
            className="btn btn-primary"
            style={{ padding: '8px 16px', borderRadius: 8, fontSize: '0.8rem' }}
          >
            <Upload size={14} /> Upload Documents
          </button>
          <button
            onClick={() => onNavigate('ask-ai')}
            className="btn btn-secondary"
            style={{ padding: '8px 16px', borderRadius: 8, fontSize: '0.8rem' }}
          >
            <BotMessageSquare size={14} color="#27C6B5" /> Intelligent Q&A
          </button>
        </div>
      </div>

      {/* Role / Department Perspective Selector */}
      <div
        className="metro-card"
        style={{
          padding: '10px 14px',
          marginBottom: 16,
          background: '#F8FAFC',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 8,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Operational Viewpoint:
          </span>
        </div>

        <div style={{ display: 'flex', gap: 6 }}>
          {ROLES.map((r) => {
            const Icon = r.icon;
            const isSelected = activeRole === r.id;
            return (
              <button
                key={r.id}
                onClick={() => setActiveRole(r.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 12px',
                  borderRadius: 6,
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  border: isSelected ? '1px solid #101C35' : '1px solid #CBD5E1',
                  background: isSelected ? '#101C35' : '#FFFFFF',
                  color: isSelected ? '#FFFFFF' : '#334155',
                  transition: 'all 0.15s ease',
                }}
              >
                <Icon size={13} color={isSelected ? '#27C6B5' : '#64748B'} />
                <span>{r.id}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Role Persona Focused Priority Card */}
      <div
        className="metro-card"
        style={{
          padding: '14px 18px',
          marginBottom: 18,
          borderLeft: '4px solid #27C6B5',
          background: '#FFFFFF',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="badge badge-teal" style={{ fontSize: '0.68rem', padding: '2px 8px' }}>
                {activeRole} Priority Console
              </span>
              <span style={{ fontSize: '0.74rem', color: '#64748B' }}>
                {ROLES.find((r) => r.id === activeRole)?.desc}
              </span>
            </div>
          </div>
          <button
            onClick={() => onNavigate('workspace')}
            style={{
              background: 'none',
              border: 'none',
              color: '#0F766E',
              fontSize: '0.74rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Open Full Department Workspace →
          </button>
        </div>

        {/* Dynamic metrics for this role */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginTop: 10 }}>
          {activeRole === 'Station Controller' && (
            <>
              <div style={{ padding: '8px 12px', background: '#F8FAFC', borderRadius: 6 }}>
                <div style={{ fontSize: '0.66rem', color: '#64748B' }}>Current Headway</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#101C35' }}>180 sec (Nominal)</div>
              </div>
              <div style={{ padding: '8px 12px', background: '#F8FAFC', borderRadius: 6 }}>
                <div style={{ fontSize: '0.66rem', color: '#64748B' }}>Sector 2 Speed Directive</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#D97706' }}>60 km/h Advisory</div>
              </div>
              <div style={{ padding: '8px 12px', background: '#F8FAFC', borderRadius: 6 }}>
                <div style={{ fontSize: '0.66rem', color: '#64748B' }}>Escalator ESC-CJ-03</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#166534' }}>Operating / 1.8mm Gap</div>
              </div>
              <div style={{ padding: '8px 12px', background: '#F8FAFC', borderRadius: 6 }}>
                <div style={{ fontSize: '0.66rem', color: '#64748B' }}>Bilingual PA System</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0F766E' }}>Malayalam & English Active</div>
              </div>
            </>
          )}

          {activeRole === 'Maintenance Engineer' && (
            <>
              <div style={{ padding: '8px 12px', background: '#F8FAFC', borderRadius: 6 }}>
                <div style={{ fontSize: '0.66rem', color: '#64748B' }}>Rolling Stock Availability</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#101C35' }}>96.5% (22/24 Trainsets)</div>
              </div>
              <div style={{ padding: '8px 12px', background: '#F8FAFC', borderRadius: 6 }}>
                <div style={{ fontSize: '0.66rem', color: '#64748B' }}>Inverter Filter Cycle Due</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#DC2626' }}>25 Nov 2026 (Due Soon)</div>
              </div>
              <div style={{ padding: '8px 12px', background: '#F8FAFC', borderRadius: 6 }}>
                <div style={{ fontSize: '0.66rem', color: '#64748B' }}>Hydraulic Tension Overhaul</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#D97706' }}>18 Nov 2026 (Station 4)</div>
              </div>
              <div style={{ padding: '8px 12px', background: '#F8FAFC', borderRadius: 6 }}>
                <div style={{ fontSize: '0.66rem', color: '#64748B' }}>Turnout Switch Tolerance</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#166534' }}>Point P-102 Tested OK</div>
              </div>
            </>
          )}

          {activeRole === 'Safety Officer' && (
            <>
              <div style={{ padding: '8px 12px', background: '#F8FAFC', borderRadius: 6 }}>
                <div style={{ fontSize: '0.66rem', color: '#64748B' }}>CMRS Statutory Audit</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#DC2626' }}>15 Dec 2026 (Mandatory)</div>
              </div>
              <div style={{ padding: '8px 12px', background: '#F8FAFC', borderRadius: 6 }}>
                <div style={{ fontSize: '0.66rem', color: '#64748B' }}>Zero Lost-Time Injury</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#166534' }}>412 Consecutive Days</div>
              </div>
              <div style={{ padding: '8px 12px', background: '#F8FAFC', borderRadius: 6 }}>
                <div style={{ fontSize: '0.66rem', color: '#64748B' }}>Pending Verification</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#D97706' }}>{stats?.conflicts_count || 3} Conflicts Pending</div>
              </div>
              <div style={{ padding: '8px 12px', background: '#F8FAFC', borderRadius: 6 }}>
                <div style={{ fontSize: '0.66rem', color: '#64748B' }}>Tunnel Evacuation Drill</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0F766E' }}>Bi-Monthly Schedule Current</div>
              </div>
            </>
          )}

          {activeRole === 'Operations Admin' && (
            <>
              <div style={{ padding: '8px 12px', background: '#F8FAFC', borderRadius: 6 }}>
                <div style={{ fontSize: '0.66rem', color: '#64748B' }}>Supported File Formats</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#101C35' }}>PDF, DOCX, TXT, XLSX, CSV, EML</div>
              </div>
              <div style={{ padding: '8px 12px', background: '#F8FAFC', borderRadius: 6 }}>
                <div style={{ fontSize: '0.66rem', color: '#64748B' }}>Ingestion Engine Health</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#166534' }}>100% Operational</div>
              </div>
              <div style={{ padding: '8px 12px', background: '#F8FAFC', borderRadius: 6 }}>
                <div style={{ fontSize: '0.66rem', color: '#64748B' }}>OCR Engine Pipeline</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0F766E' }}>Integrated & Ready</div>
              </div>
              <div style={{ padding: '8px 12px', background: '#F8FAFC', borderRadius: 6 }}>
                <div style={{ fontSize: '0.66rem', color: '#64748B' }}>Knowledge Graph Density</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#6D28D9' }}>Cross-Linked Nodes Active</div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* 5 Minimal Stat Cards */}
      <div className="grid-4" style={{ marginBottom: 20, gridTemplateColumns: 'repeat(5, 1fr)' }}>
        <div className="metro-card" style={{ padding: '16px', borderLeft: '4px solid #101C35' }}>
          <div style={{ fontSize: '0.74rem', color: '#64748B', fontWeight: 600, marginBottom: 4 }}>Documents</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#101C35' }}>
            {stats?.total_documents || 0}
          </div>
        </div>

        <div className="metro-card" style={{ padding: '16px', borderLeft: '4px solid #27C6B5' }}>
          <div style={{ fontSize: '0.74rem', color: '#64748B', fontWeight: 600, marginBottom: 4 }}>Processed</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0F766E' }}>
            {stats?.processed_documents || 0}
          </div>
        </div>

        <div className="metro-card" style={{ padding: '16px', borderLeft: '4px solid #B7A5F5' }}>
          <div style={{ fontSize: '0.74rem', color: '#64748B', fontWeight: 600, marginBottom: 4 }}>Pending</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#6D28D9' }}>
            {stats?.pending_documents || 0}
          </div>
        </div>

        <div className="metro-card" style={{ padding: '16px', borderLeft: '4px solid #EF4444' }}>
          <div style={{ fontSize: '0.74rem', color: '#64748B', fontWeight: 600, marginBottom: 4 }}>Alerts</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#DC2626' }}>
            {stats?.active_alerts || 0}
          </div>
        </div>

        <div className="metro-card" style={{ padding: '16px', borderLeft: '4px solid #F59E0B' }}>
          <div style={{ fontSize: '0.74rem', color: '#64748B', fontWeight: 600, marginBottom: 4 }}>Conflicts</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#D97706' }}>
            {stats?.conflicts_count || 0}
          </div>
        </div>
      </div>

      {/* 4 Feature Shortcut Cards */}
      <div className="grid-4" style={{ marginBottom: 20 }}>
        <div
          onClick={() => onNavigate('summarization')}
          className="metro-card metro-card-interactive"
          style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <FileText size={18} color="#0F766E" />
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#101C35' }}>AI Summarization</span>
          </div>
          <ArrowRight size={14} color="#94A3B8" />
        </div>

        <div
          onClick={() => onNavigate('document-memory')}
          className="metro-card metro-card-interactive"
          style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <BrainCircuit size={18} color="#6D28D9" />
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#101C35' }}>Document Memory</span>
          </div>
          <ArrowRight size={14} color="#94A3B8" />
        </div>

        <div
          onClick={() => onNavigate('conflict-detection')}
          className="metro-card metro-card-interactive"
          style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <GitCompare size={18} color="#B45309" />
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#101C35' }}>Conflict Detection</span>
          </div>
          <ArrowRight size={14} color="#94A3B8" />
        </div>

        <div
          onClick={() => onNavigate('knowledge-graph')}
          className="metro-card metro-card-interactive"
          style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Layers size={18} color="#101C35" />
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#101C35' }}>Knowledge Graph</span>
          </div>
          <ArrowRight size={14} color="#94A3B8" />
        </div>
      </div>

      {/* Clean Bottom Grid */}
      <div className="grid-2" style={{ gridTemplateColumns: '1.4fr 1fr' }}>
        {/* Recent Documents Table */}
        <div className="metro-card" style={{ padding: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#101C35', margin: 0 }}>
              Recent Documents
            </h3>
            <button
              onClick={() => onNavigate('documents')}
              style={{ background: 'none', border: 'none', color: '#27C6B5', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}
            >
              View All →
            </button>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.8rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #E2E8F0', color: '#64748B' }}>
                <th style={{ padding: '6px 4px', fontWeight: 600 }}>Title</th>
                <th style={{ padding: '6px 4px', fontWeight: 600 }}>Dept</th>
                <th style={{ padding: '6px 4px', fontWeight: 600, textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {stats?.recent_uploads?.slice(0, 4).map((doc) => (
                <tr key={doc.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                  <td style={{ padding: '8px 4px', fontWeight: 600, color: '#1E293B', maxWidth: 220, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {doc.title}
                  </td>
                  <td style={{ padding: '8px 4px' }}>
                    <span className="badge badge-teal" style={{ fontSize: '0.65rem', padding: '1px 6px' }}>{doc.department}</span>
                  </td>
                  <td style={{ padding: '8px 4px', textAlign: 'right' }}>
                    <button
                      onClick={() => onNavigate('summarization', doc.id)}
                      style={{
                        background: 'rgba(39, 198, 181, 0.12)',
                        color: '#0F766E',
                        border: 'none',
                        padding: '3px 8px',
                        borderRadius: 4,
                        fontWeight: 700,
                        fontSize: '0.7rem',
                        cursor: 'pointer',
                      }}
                    >
                      Summary
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Department Share */}
        <div className="metro-card" style={{ padding: 18 }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#101C35', marginBottom: 12, margin: 0 }}>
            Department Share
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {stats?.department_distribution &&
              Object.entries(stats.department_distribution).map(([dept, count]) => {
                const pct = Math.round((count / (stats.total_documents || 1)) * 100);
                return (
                  <div key={dept}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', fontWeight: 600, marginBottom: 2 }}>
                      <span style={{ color: '#334155' }}>{dept}</span>
                      <span style={{ color: '#64748B' }}>{count} ({pct}%)</span>
                    </div>
                    <div style={{ width: '100%', height: 5, borderRadius: 3, background: '#F1F5F9', overflow: 'hidden' }}>
                      <div
                        style={{
                          width: `${pct}%`,
                          height: '100%',
                          background: dept === 'Operations' ? '#27C6B5' : dept === 'Engineering' ? '#B7A5F5' : '#101C35',
                          borderRadius: 3,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
}
