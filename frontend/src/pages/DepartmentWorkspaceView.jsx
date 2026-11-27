import React, { useEffect, useState } from 'react';
import { api } from '../api';
import {
  Sparkles,
  Shield,
  Wrench,
  Activity,
  Users,
  Building,
  ClipboardList,
  AlertTriangle,
  CheckCircle2,
  Copy,
  Printer,
  X,
  FileText,
  Clock,
} from 'lucide-react';

export default function DepartmentWorkspaceView({ onNavigate, user }) {
  const [selectedDept, setSelectedDept] = useState(user?.department || 'Operations');
  const [workspaceData, setWorkspaceData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Shift Handover Modal State
  const [showHandoverModal, setShowHandoverModal] = useState(false);
  const [handoverData, setHandoverData] = useState(null);
  const [generatingHandover, setGeneratingHandover] = useState(false);
  const [copiedNotification, setCopiedNotification] = useState(false);
  const [checklistState, setChecklistState] = useState({});

  const DEPARTMENTS = [
    { id: 'Operations', label: 'Operations', icon: Activity },
    { id: 'Engineering', label: 'Engineering', icon: Wrench },
    { id: 'Safety & Security', label: 'Safety', icon: Shield },
    { id: 'Management', label: 'Management', icon: Building },
    { id: 'HR & Finance', label: 'HR', icon: Users },
  ];

  useEffect(() => {
    loadWorkspace(selectedDept);
  }, [selectedDept]);

  const loadWorkspace = async (dept) => {
    try {
      setLoading(true);
      const res = await api.getDepartmentWorkspace(dept);
      setWorkspaceData(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateHandover = async () => {
    try {
      setGeneratingHandover(true);
      const res = await api.generateShiftHandover({
        shift_name: `${selectedDept} Shift Handover (${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})`,
        department: selectedDept,
        outgoing_officer: user?.full_name || 'Outgoing Controller',
        incoming_officer: 'Relief Supervisor',
        station_sector: 'Metro Mainline Corridor (Sector 1 & 2)',
      });
      setHandoverData(res);
      // Initialize checklist state
      const initialChecks = {};
      res.structured?.checklist?.forEach((item, idx) => {
        initialChecks[idx] = item.done;
      });
      setChecklistState(initialChecks);
      setShowHandoverModal(true);
    } catch (err) {
      alert('Error generating shift handover: ' + err.message);
    } finally {
      setGeneratingHandover(false);
    }
  };

  const copyToClipboard = () => {
    if (handoverData?.briefing_markdown) {
      navigator.clipboard.writeText(handoverData.briefing_markdown);
      setCopiedNotification(true);
      setTimeout(() => setCopiedNotification(false), 2500);
    }
  };

  const toggleChecklist = (idx) => {
    setChecklistState((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div>
          <h1 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#101C35', margin: 0 }}>
            Department Workspace
          </h1>
          <span style={{ fontSize: '0.78rem', color: '#64748B' }}>
            {selectedDept} Operational Portal & Dynamic Knowledge Base
          </span>
        </div>

        {/* Action Controls & Department Tabs */}
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <button
            onClick={handleGenerateHandover}
            disabled={generatingHandover}
            className="btn btn-primary"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '7px 14px',
              borderRadius: 8,
              fontSize: '0.78rem',
              fontWeight: 700,
              background: '#101C35',
              borderColor: '#101C35',
            }}
          >
            <ClipboardList size={14} color="#27C6B5" />
            <span>{generatingHandover ? 'Synthesizing...' : 'Generate Shift Handover'}</span>
          </button>

          <div style={{ display: 'flex', gap: 4 }}>
            {DEPARTMENTS.map((dept) => {
              const Icon = dept.icon;
              const isActive = selectedDept === dept.id;
              return (
                <button
                  key={dept.id}
                  onClick={() => setSelectedDept(dept.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '6px 12px',
                    borderRadius: 8,
                    background: isActive ? '#101C35' : '#FFFFFF',
                    color: isActive ? '#FFFFFF' : '#334155',
                    border: isActive ? '1px solid #101C35' : '1px solid #E2E8F0',
                    cursor: 'pointer',
                    fontWeight: 700,
                    fontSize: '0.78rem',
                  }}
                >
                  <Icon size={14} color={isActive ? '#27C6B5' : '#64748B'} />
                  <span>{dept.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {loading ? (
        <div style={{ padding: '50px 0', textAlign: 'center', color: '#27C6B5', fontSize: '0.85rem' }}>
          Loading workspace...
        </div>
      ) : !workspaceData ? (
        <div className="metro-card" style={{ textAlign: 'center', padding: '40px 20px', color: '#64748B' }}>
          No workspace data.
        </div>
      ) : (
        <>
          {/* 4 Metric Tiles */}
          <div className="grid-4" style={{ marginBottom: 16 }}>
            <div className="metro-card" style={{ padding: '14px 18px', borderLeft: '4px solid #27C6B5' }}>
              <div style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 600 }}>Active Documents</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#101C35' }}>
                {workspaceData.metrics.active_documents}
              </div>
            </div>

            <div className="metro-card" style={{ padding: '14px 18px', borderLeft: '4px solid #EF4444' }}>
              <div style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 600 }}>Pending Actions</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#DC2626' }}>
                {workspaceData.metrics.pending_actions}
              </div>
            </div>

            <div className="metro-card" style={{ padding: '14px 18px', borderLeft: '4px solid #10B981' }}>
              <div style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 600 }}>Compliance Score</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#059669' }}>
                {workspaceData.metrics.compliance_score}
              </div>
            </div>

            <div className="metro-card" style={{ padding: '14px 18px', borderLeft: '4px solid #B7A5F5' }}>
              <div style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 600 }}>Safety Audit</div>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#6D28D9', marginTop: 3 }}>
                {workspaceData.metrics.safety_audit_status}
              </div>
            </div>
          </div>

          {/* Grid */}
          <div className="grid-2" style={{ gridTemplateColumns: '1.4fr 1fr' }}>
            {/* Documents */}
            <div className="metro-card" style={{ padding: 18 }}>
              <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#101C35', marginBottom: 12 }}>
                Documents ({workspaceData.documents?.length || 0})
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {workspaceData.documents?.map((d) => (
                  <div
                    key={d.id}
                    style={{
                      padding: 10,
                      background: '#F8FAFC',
                      borderRadius: 6,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#101C35' }}>{d.title}</div>
                      <div style={{ fontSize: '0.7rem', color: '#64748B' }}>
                        {d.category} • v{d.version}
                      </div>
                    </div>
                    <button
                      onClick={() => onNavigate('summarization', d.id)}
                      className="btn btn-outline"
                      style={{ padding: '4px 10px', fontSize: '0.72rem' }}
                    >
                      <Sparkles size={12} color="#27C6B5" /> Summary
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Department Alerts */}
            <div className="metro-card" style={{ padding: 18 }}>
              <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#101C35', marginBottom: 12 }}>
                Alerts ({workspaceData.alerts?.length || 0})
              </h3>
              {workspaceData.alerts?.length === 0 ? (
                <div style={{ fontSize: '0.8rem', color: '#64748B', textAlign: 'center', padding: '20px 0' }}>
                  No active alerts.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {workspaceData.alerts?.map((a) => (
                    <div
                      key={a.id}
                      style={{
                        padding: 10,
                        borderRadius: 6,
                        background: a.severity === 'Critical' ? '#FEF2F2' : '#FFFBEB',
                        fontSize: '0.78rem',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
                        <span className="badge badge-danger" style={{ fontSize: '0.62rem' }}>{a.severity}</span>
                        <span style={{ fontSize: '0.68rem', color: '#991B1B' }}>{a.due_date}</span>
                      </div>
                      <strong style={{ color: '#101C35' }}>{a.title}</strong>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Smart Shift Handover Modal */}
      {showHandoverModal && handoverData && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(16, 28, 53, 0.65)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: 20,
          }}
        >
          <div
            className="metro-card"
            style={{
              width: '100%',
              maxWidth: 820,
              maxHeight: '90vh',
              display: 'flex',
              flexDirection: 'column',
              padding: 0,
              overflow: 'hidden',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            }}
          >
            {/* Modal Header */}
            <div
              style={{
                padding: '16px 20px',
                borderBottom: '1px solid #E2E8F0',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: '#F8FAFC',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <ClipboardList size={22} color="#27C6B5" />
                <div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#101C35', margin: 0 }}>
                    Smart Shift Handover Briefing Dossier
                  </h3>
                  <span style={{ fontSize: '0.72rem', color: '#64748B' }}>
                    {handoverData.shift_title} • Generated {handoverData.generated_at}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button
                  onClick={copyToClipboard}
                  className="btn btn-outline"
                  style={{ padding: '6px 12px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: 6 }}
                >
                  <Copy size={13} />
                  <span>{copiedNotification ? 'Copied!' : 'Copy Dossier'}</span>
                </button>
                <button
                  onClick={() => window.print()}
                  className="btn btn-outline"
                  style={{ padding: '6px 10px', fontSize: '0.75rem', display: 'flex', alignItems: 'center' }}
                  title="Print Briefing"
                >
                  <Printer size={13} />
                </button>
                <button
                  onClick={() => setShowHandoverModal(false)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748B', padding: 4 }}
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Modal Content - Scrollable */}
            <div style={{ padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 18 }}>
              {/* Executive Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
                <div style={{ padding: 12, background: '#F1F5F9', borderRadius: 8 }}>
                  <div style={{ fontSize: '0.68rem', color: '#64748B', fontWeight: 600 }}>Active Alerts</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#DC2626' }}>
                    {handoverData.structured?.active_alerts_count || 0}
                  </div>
                </div>
                <div style={{ padding: 12, background: '#F1F5F9', borderRadius: 8 }}>
                  <div style={{ fontSize: '0.68rem', color: '#64748B', fontWeight: 600 }}>Corridor Status</div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0F766E', marginTop: 4 }}>
                    Revenue / Advisory
                  </div>
                </div>
                <div style={{ padding: 12, background: '#F1F5F9', borderRadius: 8 }}>
                  <div style={{ fontSize: '0.68rem', color: '#64748B', fontWeight: 600 }}>Outgoing Lead</div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#101C35', marginTop: 4 }}>
                    {handoverData.outgoing_officer}
                  </div>
                </div>
                <div style={{ padding: 12, background: '#F1F5F9', borderRadius: 8 }}>
                  <div style={{ fontSize: '0.68rem', color: '#64748B', fontWeight: 600 }}>Incoming Lead</div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#101C35', marginTop: 4 }}>
                    {handoverData.incoming_officer}
                  </div>
                </div>
              </div>

              {/* Infrastructure & Asset Status */}
              <div>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#101C35', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Activity size={15} color="#27C6B5" /> Infrastructure & Critical Asset Status
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  {handoverData.structured?.equipment_status?.map((eq, i) => (
                    <div key={i} style={{ padding: 10, borderRadius: 6, border: '1px solid #E2E8F0', background: '#FAFAFA' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                        <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#101C35' }}>{eq.asset}</span>
                        <span style={{ fontSize: '0.65rem', padding: '1px 6px', borderRadius: 4, background: eq.status.includes('Caution') ? '#FEF3C7' : '#DCFCE7', color: eq.status.includes('Caution') ? '#92400E' : '#166534', fontWeight: 700 }}>
                          {eq.status}
                        </span>
                      </div>
                      <p style={{ margin: 0, fontSize: '0.72rem', color: '#475569', lineHeight: 1.4 }}>{eq.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mandatory Incoming Shift Checklist */}
              <div>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#101C35', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <CheckCircle2 size={15} color="#10B981" /> Mandatory Incoming Shift Checklist
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {handoverData.structured?.checklist?.map((item, idx) => (
                    <div
                      key={idx}
                      onClick={() => toggleChecklist(idx)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '8px 12px',
                        borderRadius: 6,
                        background: checklistState[idx] ? '#F0FDF4' : '#F8FAFC',
                        border: checklistState[idx] ? '1px solid #BBF7D0' : '1px solid #E2E8F0',
                        cursor: 'pointer',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={!!checklistState[idx]}
                        onChange={() => {}}
                        style={{ cursor: 'pointer' }}
                      />
                      <span
                        style={{
                          fontSize: '0.76rem',
                          color: checklistState[idx] ? '#166534' : '#1E293B',
                          textDecoration: checklistState[idx] ? 'line-through' : 'none',
                          fontWeight: checklistState[idx] ? 500 : 600,
                          flex: 1,
                        }}
                      >
                        {item.task}
                      </span>
                      <span
                        style={{
                          fontSize: '0.62rem',
                          fontWeight: 700,
                          padding: '1px 6px',
                          borderRadius: 4,
                          background: item.priority === 'Critical' ? '#FEE2E2' : '#E2E8F0',
                          color: item.priority === 'Critical' ? '#991B1B' : '#475569',
                        }}
                      >
                        {item.priority}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Raw Dossier Preview */}
              <div>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#101C35', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <FileText size={15} color="#64748B" /> Complete Official Dossier Document
                </h4>
                <pre
                  style={{
                    margin: 0,
                    padding: 12,
                    background: '#0F172A',
                    color: '#E2E8F0',
                    borderRadius: 6,
                    fontSize: '0.72rem',
                    fontFamily: 'monospace',
                    whiteSpace: 'pre-wrap',
                    maxHeight: 180,
                    overflowY: 'auto',
                  }}
                >
                  {handoverData.briefing_markdown}
                </pre>
              </div>
            </div>

            {/* Modal Footer */}
            <div
              style={{
                padding: '12px 20px',
                borderTop: '1px solid #E2E8F0',
                display: 'flex',
                justifyContent: 'flex-end',
                background: '#F8FAFC',
              }}
            >
              <button
                onClick={() => setShowHandoverModal(false)}
                className="btn btn-primary"
                style={{ padding: '6px 16px', fontSize: '0.78rem' }}
              >
                Close & Acknowledge Handover
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
