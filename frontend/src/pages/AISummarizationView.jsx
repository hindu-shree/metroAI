import React, { useEffect, useState } from 'react';
import { api } from '../api';
import {
  Sparkles,
  Calendar,
  CheckSquare,
  Shield,
  Wrench,
  Activity,
  Briefcase,
  Layers,
  Copy,
  Check,
} from 'lucide-react';

export default function AISummarizationView({ initialDocId }) {
  const [documents, setDocuments] = useState([]);
  const [selectedDocId, setSelectedDocId] = useState(initialDocId || '');
  const [summaryData, setSummaryData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [activeDeptLens, setActiveDeptLens] = useState('safety');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    loadDocList();
  }, []);

  useEffect(() => {
    if (selectedDocId) {
      loadSummary(selectedDocId);
    }
  }, [selectedDocId]);

  const loadDocList = async () => {
    try {
      const res = await api.getDocuments();
      setDocuments(res.documents || []);
      if (!selectedDocId && res.documents?.length > 0) {
        setSelectedDocId(res.documents[0].id);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const loadSummary = async (docId) => {
    try {
      setLoading(true);
      const res = await api.getSummary(docId);
      setSummaryData(res);
    } catch (err) {
      console.error(err);
      setSummaryData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCopySummary = () => {
    if (!summaryData) return;
    const textToCopy = `METRO AI SUMMARY: ${summaryData.document.title}\n\nSHORT SUMMARY:\n${summaryData.summary.short_summary}\n\nKEY POINTS:\n${summaryData.summary.key_points.map((p) => `• ${p}`).join('\n')}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="page-container">
      {/* Clean Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#101C35', margin: 0 }}>
            AI Document Summarization
          </h1>
          <p style={{ color: '#64748B', fontSize: '0.82rem', marginTop: 4, margin: 0 }}>
            Extractive executive summaries, key points, and department-specific perspectives.
          </p>
        </div>

        {summaryData && (
          <button
            onClick={handleCopySummary}
            className="btn btn-outline"
            style={{ padding: '8px 14px', fontSize: '0.78rem' }}
          >
            {copied ? <Check size={14} color="#10B981" /> : <Copy size={14} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        )}
      </div>

      {/* Document Selector */}
      <div className="metro-card" style={{ marginBottom: 20, padding: '14px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#101C35' }}>Select Document:</span>
          <div style={{ flex: 1, minWidth: 280 }}>
            <select
              value={selectedDocId}
              onChange={(e) => setSelectedDocId(Number(e.target.value))}
              className="metro-input metro-select"
              style={{ fontSize: '0.82rem', fontWeight: 600 }}
            >
              {documents.map((d) => (
                <option key={d.id} value={d.id}>
                  [{d.department}] {d.title} (v{d.version})
                </option>
              ))}
            </select>
          </div>

          {summaryData && (
            <div style={{ display: 'flex', gap: 6 }}>
              <span className="badge badge-teal" style={{ fontSize: '0.7rem' }}>{summaryData.document.department}</span>
              <span className="badge badge-lavender" style={{ fontSize: '0.7rem' }}>{summaryData.document.category}</span>
            </div>
          )}
        </div>
      </div>

      {loading ? (
        <div style={{ padding: '60px 0', textAlign: 'center', color: '#27C6B5', fontWeight: 600 }}>
          Generating operational summary...
        </div>
      ) : !summaryData ? (
        <div style={{ padding: '60px 0', textAlign: 'center', color: '#64748B' }}>
          Select a document to view summary.
        </div>
      ) : (
        <>
          {/* Clean Tab Navigation */}
          <div style={{ display: 'flex', gap: 6, borderBottom: '1px solid #E2E8F0', marginBottom: 20 }}>
            <button
              onClick={() => setActiveTab('overview')}
              style={{
                background: 'none',
                border: 'none',
                borderBottom: activeTab === 'overview' ? '3px solid #27C6B5' : '3px solid transparent',
                padding: '8px 16px',
                fontWeight: 700,
                fontSize: '0.82rem',
                color: activeTab === 'overview' ? '#101C35' : '#64748B',
                cursor: 'pointer',
              }}
            >
              Executive Summary & Key Points
            </button>
            <button
              onClick={() => setActiveTab('detailed')}
              style={{
                background: 'none',
                border: 'none',
                borderBottom: activeTab === 'detailed' ? '3px solid #27C6B5' : '3px solid transparent',
                padding: '8px 16px',
                fontWeight: 700,
                fontSize: '0.82rem',
                color: activeTab === 'detailed' ? '#101C35' : '#64748B',
                cursor: 'pointer',
              }}
            >
              Detailed Breakdown
            </button>
            <button
              onClick={() => setActiveTab('department')}
              style={{
                background: 'none',
                border: 'none',
                borderBottom: activeTab === 'department' ? '3px solid #27C6B5' : '3px solid transparent',
                padding: '8px 16px',
                fontWeight: 700,
                fontSize: '0.82rem',
                color: activeTab === 'department' ? '#101C35' : '#64748B',
                cursor: 'pointer',
              }}
            >
              Department Lenses
            </button>
            <button
              onClick={() => setActiveTab('actions')}
              style={{
                background: 'none',
                border: 'none',
                borderBottom: activeTab === 'actions' ? '3px solid #27C6B5' : '3px solid transparent',
                padding: '8px 16px',
                fontWeight: 700,
                fontSize: '0.82rem',
                color: activeTab === 'actions' ? '#101C35' : '#64748B',
                cursor: 'pointer',
              }}
            >
              Actions & Deadlines
            </button>
          </div>

          {/* TAB 1: EXECUTIVE SUMMARY */}
          {activeTab === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {/* Short Summary */}
              <div className="metro-card" style={{ borderLeft: '4px solid #27C6B5', padding: 20 }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#0F766E', textTransform: 'uppercase', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Sparkles size={15} /> Summary Overview
                </div>
                <p style={{ fontSize: '0.88rem', color: '#1E293B', lineHeight: 1.7, margin: 0 }}>
                  {summaryData.summary.short_summary}
                </p>

                {/* Keywords Chips */}
                <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid #F1F5F9', display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 600 }}>Keywords:</span>
                  {summaryData.summary.keywords.map((kw, i) => (
                    <span key={i} className="badge badge-teal" style={{ fontSize: '0.68rem', padding: '2px 8px' }}>
                      #{kw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Points */}
              <div className="metro-card" style={{ padding: 20 }}>
                <h3 style={{ fontSize: '0.92rem', fontWeight: 700, color: '#101C35', marginBottom: 12 }}>
                  Key Points
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {summaryData.summary.key_points.map((pt, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                      <div
                        style={{
                          width: 20,
                          height: 20,
                          minWidth: 20,
                          borderRadius: '50%',
                          background: 'rgba(39, 198, 181, 0.18)',
                          color: '#0F766E',
                          fontWeight: 800,
                          fontSize: '0.7rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginTop: 2,
                        }}
                      >
                        {idx + 1}
                      </div>
                      <div style={{ fontSize: '0.82rem', color: '#334155', lineHeight: 1.5 }}>
                        {pt}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DETAILED SUMMARY */}
          {activeTab === 'detailed' && (
            <div className="metro-card" style={{ padding: 20 }}>
              <div style={{ whiteSpace: 'pre-wrap', fontSize: '0.85rem', color: '#334155', lineHeight: 1.8 }}>
                {summaryData.summary.detailed_summary}
              </div>
            </div>
          )}

          {/* TAB 3: DEPARTMENT LENSES */}
          {activeTab === 'department' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Department Buttons */}
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  onClick={() => setActiveDeptLens('safety')}
                  className={`btn ${activeDeptLens === 'safety' ? 'btn-primary' : 'btn-outline'}`}
                  style={{ padding: '6px 14px', fontSize: '0.76rem' }}
                >
                  <Shield size={13} /> Safety
                </button>
                <button
                  onClick={() => setActiveDeptLens('engineering')}
                  className={`btn ${activeDeptLens === 'engineering' ? 'btn-primary' : 'btn-outline'}`}
                  style={{ padding: '6px 14px', fontSize: '0.76rem' }}
                >
                  <Wrench size={13} /> Engineering
                </button>
                <button
                  onClick={() => setActiveDeptLens('operations')}
                  className={`btn ${activeDeptLens === 'operations' ? 'btn-primary' : 'btn-outline'}`}
                  style={{ padding: '6px 14px', fontSize: '0.76rem' }}
                >
                  <Activity size={13} /> Operations
                </button>
                <button
                  onClick={() => setActiveDeptLens('management')}
                  className={`btn ${activeDeptLens === 'management' ? 'btn-primary' : 'btn-outline'}`}
                  style={{ padding: '6px 14px', fontSize: '0.76rem' }}
                >
                  <Briefcase size={13} /> Management
                </button>
              </div>

              {/* Lens Content */}
              <div className="metro-card" style={{ borderLeft: '4px solid #B7A5F5', padding: 20 }}>
                <div style={{ fontSize: '0.76rem', fontWeight: 800, color: '#6D28D9', textTransform: 'uppercase', marginBottom: 8 }}>
                  {activeDeptLens} Perspective
                </div>
                <p style={{ fontSize: '0.88rem', color: '#1E293B', lineHeight: 1.7, margin: 0 }}>
                  {activeDeptLens === 'safety' && summaryData.summary.dept_safety_summary}
                  {activeDeptLens === 'engineering' && summaryData.summary.dept_engineering_summary}
                  {activeDeptLens === 'operations' && summaryData.summary.dept_operations_summary}
                  {activeDeptLens === 'management' && summaryData.summary.dept_management_summary}
                </p>
              </div>
            </div>
          )}

          {/* TAB 4: ACTIONS & DEADLINES */}
          {activeTab === 'actions' && (
            <div className="grid-2" style={{ gap: 16 }}>
              {/* Action Items */}
              <div className="metro-card" style={{ padding: 20 }}>
                <h3 style={{ fontSize: '0.92rem', fontWeight: 700, color: '#101C35', marginBottom: 12 }}>
                  Action Items
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {summaryData.summary.action_items.map((action, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, background: '#F8FAFC', padding: 10, borderRadius: 6 }}>
                      <input type="checkbox" style={{ marginTop: 3 }} />
                      <span style={{ fontSize: '0.8rem', color: '#334155' }}>
                        {action}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Important Dates */}
              <div className="metro-card" style={{ padding: 20 }}>
                <h3 style={{ fontSize: '0.92rem', fontWeight: 700, color: '#101C35', marginBottom: 12 }}>
                  Important Dates & Cycles
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {summaryData.summary.important_dates.map((date, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#FAF5FF', padding: 10, borderRadius: 6 }}>
                      <Calendar size={14} color="#7C3AED" />
                      <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#5B21B6' }}>
                        {date}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
