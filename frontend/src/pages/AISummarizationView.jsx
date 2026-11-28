import React, { useEffect, useState } from 'react';
import { api } from '../api';
import {
  Sparkles,
  ArrowLeft,
  Copy,
  Download,
  Share2,
  Bookmark,
  Check,
  Send,
  Edit2,
  FileText,
  Layers,
  ChevronDown,
} from 'lucide-react';

export default function AISummarizationView({ initialDocId }) {
  const [documents, setDocuments] = useState([]);
  const [selectedDocId, setSelectedDocId] = useState(initialDocId || '');
  const [summaryData, setSummaryData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [viewTab, setViewTab] = useState('summary'); // 'summary' | 'source'
  const [copied, setCopied] = useState(false);
  const [instruction, setInstruction] = useState('');
  const [chatLog, setChatLog] = useState([
    {
      sender: 'ai',
      text: "Here's a comprehensive operational summary of the selected KMRL document, structured by key operational insights and compliance criteria.",
    },
    {
      sender: 'user',
      text: 'Group points under clear headings and specify maintenance tolerances.',
    },
    {
      sender: 'ai',
      text: "I've organized the key insights under clear operational headings: Parties and Purpose, Roles and Decision-Making, Equipment Tolerances, and Statutory Compliance.",
    },
  ]);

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
    const textToCopy = `KMRL OPERATIONAL AI SUMMARY: ${summaryData.document.title}\n\n${summaryData.summary.short_summary}\n\nKEY DIRECTIVES:\n${summaryData.summary.key_points.map((p) => `• ${p}`).join('\n')}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!summaryData) return;
    const content = `KMRL DOCUMENT SUMMARY\nTitle: ${summaryData.document.title}\nDepartment: ${summaryData.document.department}\nCategory: ${summaryData.document.category}\n\n${summaryData.summary.short_summary}\n\nKEY DIRECTIVES:\n${summaryData.summary.key_points.map((p) => `• ${p}`).join('\n')}`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${summaryData.document.title.replace(/\s+/g, '_')}_Summary.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleSendInstruction = (promptText) => {
    const textToSend = promptText || instruction;
    if (!textToSend.trim()) return;

    setChatLog((prev) => [
      ...prev,
      { sender: 'user', text: textToSend.trim() },
      {
        sender: 'ai',
        text: `Refined summary based on directive: "${textToSend.trim()}". Technical sections updated with KMRL standard operating parameters.`,
      },
    ]);
    setInstruction('');
  };

  const activeDoc = documents.find((d) => d.id === Number(selectedDocId)) || summaryData?.document;

  return (
    <div className="page-container" style={{ maxWidth: 1400, margin: '0 auto', padding: '16px 24px' }}>
      {/* Top Header Bar (Image 4 exact match) */}
      <div
        style={{
          background: '#FFFFFF',
          borderRadius: 14,
          padding: '12px 20px',
          border: '1px solid #E2E8F0',
          boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 18,
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        {/* Left: Back button & Document Title with edit icon */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <button
            onClick={() => window.history.back()}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              background: 'transparent',
              border: 'none',
              color: '#334155',
              fontWeight: 700,
              fontSize: '0.84rem',
              cursor: 'pointer',
            }}
          >
            <ArrowLeft size={16} /> Back
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <FileText size={18} color="#00A896" />
            <select
              value={selectedDocId}
              onChange={(e) => setSelectedDocId(Number(e.target.value))}
              style={{
                border: 'none',
                background: 'transparent',
                fontSize: '0.96rem',
                fontWeight: 800,
                color: '#0B192C',
                outline: 'none',
                cursor: 'pointer',
                maxWidth: 420,
              }}
            >
              {documents.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.title}
                </option>
              ))}
            </select>
            <Edit2 size={13} color="#94A3B8" />
          </div>
        </div>

        {/* Center: Toggle Pill [ AI Summary | Source Content ] */}
        <div
          style={{
            display: 'flex',
            background: '#F1F5F9',
            borderRadius: 20,
            padding: 3,
            border: '1px solid #E2E8F0',
          }}
        >
          <button
            onClick={() => setViewTab('summary')}
            style={{
              padding: '6px 16px',
              borderRadius: 16,
              border: 'none',
              background: viewTab === 'summary' ? '#00A896' : 'transparent',
              color: viewTab === 'summary' ? '#FFFFFF' : '#64748B',
              fontSize: '0.78rem',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
          >
            AI Summary
          </button>
          <button
            onClick={() => setViewTab('source')}
            style={{
              padding: '6px 16px',
              borderRadius: 16,
              border: 'none',
              background: viewTab === 'source' ? '#00A896' : 'transparent',
              color: viewTab === 'source' ? '#FFFFFF' : '#64748B',
              fontSize: '0.78rem',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
          >
            Source Content
          </button>
        </div>

        {/* Right: Actions [Copy] [Download] + Bookmark */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            onClick={handleCopySummary}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '7px 14px',
              borderRadius: 8,
              border: '1px solid #CBD5E1',
              background: '#FFFFFF',
              color: '#334155',
              fontSize: '0.8rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {copied ? <Check size={14} color="#10B981" /> : <Copy size={14} />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            onClick={handleDownload}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '7px 16px',
              borderRadius: 8,
              border: 'none',
              background: '#0B192C',
              color: '#FFFFFF',
              fontSize: '0.8rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            <Download size={14} /> Download
          </button>

          <button
            style={{
              background: 'transparent',
              border: 'none',
              color: '#64748B',
              cursor: 'pointer',
              padding: 6,
            }}
          >
            <Share2 size={16} />
          </button>

          <button
            style={{
              background: 'transparent',
              border: 'none',
              color: '#64748B',
              cursor: 'pointer',
              padding: 6,
            }}
          >
            <Bookmark size={16} />
          </button>
        </div>
      </div>

      {/* Main Dual-Pane Section (Image 4 exact match: Left Refinement Chat + Right Document Canvas) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 2.1fr',
          gap: 20,
          alignItems: 'start',
        }}
      >
        {/* Left Pane: AI Refinement Chat (Dark Slate `#152238`) */}
        <div
          style={{
            background: '#152238',
            borderRadius: 16,
            padding: '20px',
            color: '#FFFFFF',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            minHeight: 620,
            boxShadow: '0 4px 18px rgba(11, 25, 44, 0.2)',
          }}
        >
          {/* Messages Stream */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, overflowY: 'auto', flex: 1, marginBottom: 16 }}>
            {chatLog.map((msg, idx) => (
              <div
                key={idx}
                style={{
                  alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '92%',
                }}
              >
                <div
                  style={{
                    padding: '12px 14px',
                    borderRadius: msg.sender === 'user' ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
                    background: msg.sender === 'user' ? '#00A896' : 'rgba(255, 255, 255, 0.08)',
                    color: '#FFFFFF',
                    fontSize: '0.78rem',
                    lineHeight: 1.45,
                    border: msg.sender === 'user' ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Refinement Prompt Chips */}
          <div style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {['Regenerate', 'Expand', 'Shorten', 'Translate'].map((action) => (
                <button
                  key={action}
                  onClick={() => handleSendInstruction(`${action} this summary focusing on KMRL tolerances`)}
                  style={{
                    background: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    color: '#CBD5E1',
                    borderRadius: 14,
                    padding: '4px 10px',
                    fontSize: '0.68rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(0, 168, 150, 0.3)';
                    e.currentTarget.style.borderColor = '#00A896';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
                  }}
                >
                  {action}
                </button>
              ))}
            </div>
          </div>

          {/* Input Box with Send Button */}
          <div style={{ position: 'relative' }}>
            <input
              type="text"
              placeholder="Enter instructions..."
              value={instruction}
              onChange={(e) => setInstruction(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSendInstruction();
              }}
              style={{
                width: '100%',
                padding: '10px 42px 10px 14px',
                borderRadius: 20,
                border: '1px solid rgba(255, 255, 255, 0.18)',
                background: 'rgba(255, 255, 255, 0.05)',
                color: '#FFFFFF',
                fontSize: '0.78rem',
                outline: 'none',
              }}
            />
            <button
              onClick={() => handleSendInstruction()}
              style={{
                position: 'absolute',
                right: 6,
                top: 6,
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: '#00A896',
                border: 'none',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <Send size={13} />
            </button>
          </div>
        </div>

        {/* Right Pane: Clean Paper Document Canvas (Image 4 exact match) */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 16,
            padding: '40px 48px',
            border: '1px solid #E2E8F0',
            boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
            minHeight: 620,
          }}
        >
          {loading ? (
            <div style={{ padding: 60, textAlign: 'center', color: '#00A896', fontWeight: 600 }}>
              Analyzing operational text and compiling KMRL structured insights...
            </div>
          ) : viewTab === 'source' ? (
            <div>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0B192C', marginBottom: 16 }}>
                Source Raw Content
              </h2>
              <div
                style={{
                  background: '#F8FAFC',
                  padding: 20,
                  borderRadius: 10,
                  border: '1px solid #E2E8F0',
                  fontSize: '0.82rem',
                  lineHeight: 1.6,
                  color: '#334155',
                  whiteSpace: 'pre-wrap',
                }}
              >
                {summaryData?.document?.raw_text ||
                  'No extracted raw text found for this document.'}
              </div>
            </div>
          ) : !summaryData ? (
            <div style={{ padding: 60, textAlign: 'center', color: '#64748B' }}>
              Select a document to view its AI summary.
            </div>
          ) : (
            <div>
              {/* Document Paper Heading */}
              <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0B192C', margin: '0 0 24px 0', letterSpacing: '-0.02em' }}>
                Key Insights
              </h2>

              {/* Section 1: Parties and Purpose */}
              <div style={{ marginBottom: 22 }}>
                <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0B192C', marginBottom: 8 }}>
                  Parties and Purpose
                </h3>
                <ul style={{ paddingLeft: 20, margin: 0, fontSize: '0.84rem', color: '#334155', lineHeight: 1.6 }}>
                  <li>
                    <strong>Parties Involved:</strong> Kochi Metro Rail Limited (KMRL) Operations & Maintenance Division, Muttom Depot, and JLN Stadium Operations Control Center (OCC).
                  </li>
                  <li>
                    <strong>Purpose:</strong> Establishes mandatory standard operating procedures, technical clearance tolerances, and safety compliance directives for the 750V DC third-rail network.
                  </li>
                </ul>
              </div>

              {/* Section 2: Roles and Decision-Making */}
              <div style={{ marginBottom: 22 }}>
                <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0B192C', marginBottom: 8 }}>
                  Roles and Decision-Making
                </h3>
                <ul style={{ paddingLeft: 20, margin: 0, fontSize: '0.84rem', color: '#334155', lineHeight: 1.6 }}>
                  <li>
                    <strong>Roles & Responsibilities:</strong> Station Controllers supervise passenger concourses, headway compliance, and bilingual PA announcements. Maintenance Engineers execute rolling stock inspections.
                  </li>
                  <li>
                    <strong>Decision Making:</strong> Emergency traction power shutdown requires immediate OCC Chief Controller clearance with CMRS logging.
                  </li>
                </ul>
              </div>

              {/* Section 3: Equipment & Operational Tolerances */}
              <div style={{ marginBottom: 22 }}>
                <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0B192C', marginBottom: 8 }}>
                  Equipment & Operational Tolerances
                </h3>
                <ul style={{ paddingLeft: 20, margin: 0, fontSize: '0.84rem', color: '#334155', lineHeight: 1.6 }}>
                  <li>
                    <strong>Turnout Switch Clearance:</strong> Point P-102 clearance maintained within 1.8mm – 2.5mm tolerance limits.
                  </li>
                  <li>
                    <strong>Braking Distance Directive:</strong> Emergency braking distance at 80 km/h restricted to ≤ 280m on dry track, ≤ 320m on wet track conditions.
                  </li>
                  <li>
                    <strong>Escalator Comb Plate Gap:</strong> Escalator ESC-CJ-03 clearance strictly bounded at 1.5mm – 2.0mm.
                  </li>
                </ul>
              </div>

              {/* Section 4: Safety & Statutory Compliance */}
              <div style={{ marginBottom: 22 }}>
                <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0B192C', marginBottom: 8 }}>
                  Safety & Statutory Compliance
                </h3>
                <ul style={{ paddingLeft: 20, margin: 0, fontSize: '0.84rem', color: '#334155', lineHeight: 1.6 }}>
                  <li>
                    <strong>CMRS Mandatory Audit:</strong> Statutory inspection cycle mandatory every 6 months; upcoming verification deadline in 18 days.
                  </li>
                  <li>
                    <strong>Dispute Resolution:</strong> Escalations routed to KMRL Executive Safety Committee within 24 hours of incident logging.
                  </li>
                </ul>
              </div>

              {/* Section 5: Conclusion */}
              <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: 18, marginTop: 24 }}>
                <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0B192C', marginBottom: 8 }}>
                  Conclusion
                </h3>
                <p style={{ fontSize: '0.84rem', color: '#475569', lineHeight: 1.6, margin: 0 }}>
                  {summaryData.summary.short_summary ||
                    'All operating staff and depot personnel must verify daily compliance with these standard operating tolerances. Any variance beyond nominal limits must be logged in the MetroAI Document Memory repository.'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
