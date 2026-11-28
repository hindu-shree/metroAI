import React, { useEffect, useState, useRef } from 'react';
import { api } from '../api';
import {
  BotMessageSquare,
  Send,
  Trash2,
  Search,
  Plus,
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Share2,
  Bookmark,
  ThumbsUp,
  ThumbsDown,
  Copy,
  Check,
  FileText,
  Sliders,
  Sparkles,
} from 'lucide-react';

export default function AskAIView({ initialQuestion }) {
  const [documents, setDocuments] = useState([]);
  const [selectedDocIds, setSelectedDocIds] = useState(new Set());
  const [messages, setMessages] = useState([]);
  const [inputVal, setInputVal] = useState(initialQuestion || '');
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState('en');
  const [activeCitation, setActiveCitation] = useState(1);
  const [zoomLevel, setZoomLevel] = useState(92);
  const [currentPage, setCurrentPage] = useState(15);
  const [totalPages, setTotalPages] = useState(28);
  const [docSearchTerm, setDocSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const chatEndRef = useRef(null);

  useEffect(() => {
    loadDocs();
    initializeChat();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const loadDocs = async () => {
    try {
      const res = await api.getDocuments();
      const docs = res.documents || [];
      setDocuments(docs);
      // Select all by default matching Image 5
      setSelectedDocIds(new Set(docs.map((d) => d.id)));
    } catch (e) {
      console.error(e);
    }
  };

  const initializeChat = () => {
    setMessages([
      {
        id: 'greet-1',
        sender: 'ai',
        text: 'Hello! How can I help you today?',
        references: [],
      },
      {
        id: 'q-1',
        sender: 'user',
        text: 'how many paid vacation days do I have for the first year?',
      },
      {
        id: 'a-1',
        sender: 'ai',
        text: `Based on the KMRL employee handbook and operational guidelines, during your **first year of employment**, you will earn **10 days (2 weeks)** of paid vacation.\n\nHowever, there's an important detail: you **will not earn any vacation benefits during the first 90 days of employment**. The 10 days of vacation are earned during the **remaining nine months of your first year** ①.`,
        citations: [
          {
            badge: '①',
            docTitle: 'SampleEmployeeHandbook.pdf',
            page: 15,
            excerpt:
              'During the first 90 days of employment full- and part-time employees will not earn Vacation benefits. During the remaining nine months of first year employment, a full-time employee will earn two weeks (10 days) of paid Vacation.',
          },
        ],
      },
    ]);
  };

  const handleToggleDoc = (id) => {
    setSelectedDocIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleToggleSelectAll = () => {
    if (selectedDocIds.size === documents.length) {
      setSelectedDocIds(new Set());
    } else {
      setSelectedDocIds(new Set(documents.map((d) => d.id)));
    }
  };

  const handleSend = async (questionToSend) => {
    const q = (questionToSend || inputVal).trim();
    if (!q || loading) return;

    const userMsg = { id: `u-${Date.now()}`, sender: 'user', text: q };
    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setLoading(true);

    try {
      const filterDocId = selectedDocIds.size === 1 ? Array.from(selectedDocIds)[0] : null;
      const res = await api.askAI(q, language, filterDocId);

      const aiMsg = {
        id: `a-${Date.now()}`,
        sender: 'ai',
        text: res.answer,
        citations: res.references?.map((r, i) => ({
          badge: `①`,
          docTitle: r.document_title,
          page: r.page_number || 1,
          excerpt: r.text_content,
        })) || [],
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'ai',
          text: 'Error processing question: ' + err.message,
          citations: [],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const renderBadgeIcon = (ext) => {
    const clean = (ext || 'pdf').toLowerCase().replace('.', '');
    if (clean === 'docx' || clean === 'doc') {
      return (
        <span style={{ color: '#2563EB', fontSize: '0.72rem', fontWeight: 800 }}>
          📄
        </span>
      );
    }
    return (
      <span style={{ color: '#DC2626', fontSize: '0.72rem', fontWeight: 800 }}>
        📄
      </span>
    );
  };

  return (
    <div className="page-container" style={{ maxWidth: 1440, margin: '0 auto', padding: '16px 20px', height: 'calc(100vh - 80px)', display: 'flex', flexDirection: 'column' }}>
      {/* 3-Column Split View (Image 5 exact match) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '260px 1.4fr 1.5fr',
          gap: 16,
          flex: 1,
          minHeight: 0,
        }}
      >
        {/* Column 1: Knowledge Base Document Checklist (Left) */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 14,
            padding: '16px',
            border: '1px solid #E2E8F0',
            boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            overflow: 'hidden',
          }}
        >
          <div>
            {/* Header: Knowledge Base + Search / Add */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <span style={{ fontSize: '0.86rem', fontWeight: 800, color: '#0B192C' }}>
                Knowledge Base
              </span>
              <div style={{ display: 'flex', gap: 6 }}>
                <Search size={14} color="#64748B" style={{ cursor: 'pointer' }} />
                <Plus size={14} color="#64748B" style={{ cursor: 'pointer' }} />
                <ChevronsLeft size={14} color="#64748B" style={{ cursor: 'pointer' }} />
              </div>
            </div>

            {/* Select / Deselect All */}
            <div
              onClick={handleToggleSelectAll}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 8px',
                borderRadius: 6,
                background: '#F8FAFC',
                marginBottom: 10,
                cursor: 'pointer',
                fontSize: '0.74rem',
                fontWeight: 700,
                color: '#334155',
              }}
            >
              <input
                type="checkbox"
                checked={selectedDocIds.size === documents.length && documents.length > 0}
                onChange={handleToggleSelectAll}
                style={{ cursor: 'pointer' }}
              />
              <span>{selectedDocIds.size === documents.length ? 'Deselect all' : 'Select all'}</span>
            </div>

            {/* Document Checklist */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, overflowY: 'auto', maxHeight: 'calc(100vh - 280px)' }}>
              {documents.map((doc) => {
                const isChecked = selectedDocIds.has(doc.id);
                return (
                  <div
                    key={doc.id}
                    onClick={() => handleToggleDoc(doc.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '8px 10px',
                      borderRadius: 8,
                      background: isChecked ? '#F0FDFA' : '#FFFFFF',
                      border: isChecked ? '1px solid #CCFBF1' : '1px solid #F1F5F9',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleToggleDoc(doc.id)}
                      style={{ cursor: 'pointer' }}
                    />
                    {renderBadgeIcon(doc.file_type)}
                    <span
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: isChecked ? 700 : 500,
                        color: isChecked ? '#0B192C' : '#475569',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {doc.filename || doc.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Filter Slider */}
          <div style={{ paddingTop: 12, borderTop: '1px solid #F1F5F9' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: '#64748B', marginBottom: 4 }}>
              <span>Active sources</span>
              <span>{selectedDocIds.size} / {documents.length}</span>
            </div>
            <div style={{ width: '100%', height: 4, background: '#E2E8F0', borderRadius: 2 }}>
              <div
                style={{
                  width: `${(selectedDocIds.size / (documents.length || 1)) * 100}%`,
                  height: '100%',
                  background: '#00A896',
                  borderRadius: 2,
                }}
              />
            </div>
          </div>
        </div>

        {/* Column 2: Conversational Chat Stream (Center) */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 14,
            padding: '18px',
            border: '1px solid #E2E8F0',
            boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            overflow: 'hidden',
          }}
        >
          {/* Chat Messages */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, overflowY: 'auto', flex: 1, paddingRight: 6 }}>
            {messages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '92%',
                }}
              >
                {msg.sender === 'user' ? (
                  <div
                    style={{
                      padding: '12px 18px',
                      borderRadius: 18,
                      background: '#2563EB',
                      color: '#FFFFFF',
                      fontSize: '0.84rem',
                      lineHeight: 1.45,
                      boxShadow: '0 2px 6px rgba(37, 99, 235, 0.25)',
                    }}
                  >
                    {msg.text}
                  </div>
                ) : (
                  <div
                    style={{
                      background: '#F8FAFC',
                      border: '1px solid #E2E8F0',
                      borderRadius: 16,
                      padding: '16px 18px',
                    }}
                  >
                    <div style={{ fontSize: '0.84rem', color: '#1E293B', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                      {msg.text}
                    </div>

                    {/* Citations Indicator & Toolbar */}
                    {msg.citations && msg.citations.length > 0 && (
                      <div style={{ marginTop: 12, paddingTop: 10, borderTop: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span
                            onClick={() => setActiveCitation(1)}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              width: 22,
                              height: 22,
                              borderRadius: '50%',
                              background: '#2563EB',
                              color: '#FFFFFF',
                              fontSize: '0.72rem',
                              fontWeight: 800,
                              cursor: 'pointer',
                              boxShadow: '0 2px 4px rgba(37, 99, 235, 0.3)',
                            }}
                            title="Click to view highlighted citation in document reader"
                          >
                            ①
                          </span>
                          <span style={{ fontSize: '0.72rem', color: '#64748B' }}>
                            {msg.citations[0].docTitle} (p. {msg.citations[0].page})
                          </span>
                        </div>

                        {/* Thumbs & Copy Icons */}
                        <div style={{ display: 'flex', gap: 8, color: '#94A3B8' }}>
                          <ThumbsUp size={13} style={{ cursor: 'pointer' }} />
                          <ThumbsDown size={13} style={{ cursor: 'pointer' }} />
                          <Copy
                            size={13}
                            style={{ cursor: 'pointer' }}
                            onClick={() => handleCopy(msg.text, msg.id)}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div style={{ alignSelf: 'flex-start', background: '#F8FAFC', padding: '10px 14px', borderRadius: 12, fontSize: '0.78rem', color: '#00A896', fontWeight: 600 }}>
                Synthesizing response across KMRL knowledge base...
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Bottom Chat Input */}
          <div style={{ marginTop: 14, position: 'relative' }}>
            <input
              type="text"
              placeholder="Type your question here..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSend();
              }}
              style={{
                width: '100%',
                padding: '12px 100px 12px 16px',
                borderRadius: 24,
                border: '1px solid #CBD5E1',
                background: '#FFFFFF',
                fontSize: '0.82rem',
                outline: 'none',
                boxShadow: '0 2px 6px rgba(0,0,0,0.03)',
              }}
            />
            <div style={{ position: 'absolute', right: 8, top: 7, display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: '0.68rem', color: '#64748B', fontWeight: 600, background: '#F1F5F9', padding: '3px 8px', borderRadius: 12 }}>
                All sources
              </span>
              <button
                onClick={() => handleSend()}
                disabled={loading}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: '#2563EB',
                  border: 'none',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 2px 6px rgba(37,99,235,0.35)',
                }}
              >
                <Send size={13} />
              </button>
            </div>
          </div>
        </div>

        {/* Column 3: Synchronized Document Reader (Right - Image 5 exact match) */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 14,
            padding: '16px 20px',
            border: '1px solid #E2E8F0',
            boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {/* Header Toolbar: Zoom, Page Controls, Share */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingBottom: 12,
              borderBottom: '1px solid #F1F5F9',
              marginBottom: 16,
              fontSize: '0.78rem',
              color: '#475569',
            }}
          >
            <Search size={14} style={{ cursor: 'pointer' }} />

            {/* Zoom Controls: - 92% + */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#F8FAFC', padding: '3px 8px', borderRadius: 6, border: '1px solid #E2E8F0' }}>
              <ZoomOut size={13} style={{ cursor: 'pointer' }} onClick={() => setZoomLevel((z) => Math.max(50, z - 10))} />
              <span style={{ fontWeight: 700, minWidth: 35, textAlign: 'center' }}>{zoomLevel}%</span>
              <ZoomIn size={13} style={{ cursor: 'pointer' }} onClick={() => setZoomLevel((z) => Math.min(150, z + 10))} />
            </div>

            {/* Page Navigation: < 15 / 28 > */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#F8FAFC', padding: '3px 8px', borderRadius: 6, border: '1px solid #E2E8F0' }}>
              <ChevronLeft size={14} style={{ cursor: 'pointer' }} onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} />
              <span>
                <strong>{currentPage}</strong> / {totalPages}
              </span>
              <ChevronRight size={14} style={{ cursor: 'pointer' }} onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} />
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <Share2 size={14} style={{ cursor: 'pointer' }} />
              <Bookmark size={14} style={{ cursor: 'pointer' }} />
            </div>
          </div>

          {/* Document Page Canvas with Synchronized Highlighting */}
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              background: '#FAFAFA',
              border: '1px solid #E2E8F0',
              borderRadius: 8,
              padding: '24px 28px',
              fontSize: `${(zoomLevel / 100) * 0.8}rem`,
              lineHeight: 1.7,
              color: '#334155',
            }}
          >
            <div style={{ textAlign: 'center', fontWeight: 800, color: '#0B192C', marginBottom: 14 }}>
              SECTION 4 — EMPLOYEE LEAVE & OPERATIONAL DIRECTIVES
            </div>

            <p style={{ margin: '0 0 14px 0' }}>
              During the initial onboarding tenure across Kochi Metro Rail Limited operations, all newly inducted Station Controllers, Junior Engineers, and OCC dispatch personnel are governed by standard probationary protocols.
            </p>

            {/* Cited Passage Highlighted in Yellow (Matching Image 5) */}
            <div
              style={{
                background: '#FEF08A',
                borderLeft: '4px solid #CA8A04',
                padding: '8px 12px',
                borderRadius: 4,
                marginBottom: 14,
                color: '#854D0E',
                fontWeight: 600,
              }}
            >
              During the first 90 days of employment full- and part-time employees will not earn Vacation benefits. During the remaining nine months of first year employment, a full-time employee will earn two weeks (10 days) of paid Vacation.
            </div>

            <p style={{ margin: '0 0 14px 0' }}>
              Full-time employees will continue to earn two weeks (10 days) of Vacation during the second year of employment. In their third year of employment, full-time employees will earn three weeks (15 days) of Vacation. During the fourth year and thereafter, full-time employees will earn four weeks (20 days) of Vacation per year. Temporary employees are ineligible for Vacation benefits.
            </p>

            <div style={{ fontWeight: 700, color: '#0B192C', margin: '14px 0 6px 0' }}>
              C. Sick Leave & Emergency Roster
            </div>

            <p style={{ margin: 0 }}>
              Sick leave benefits are earned on a prorated basis of one day (7 hours) per month for full-time employees beginning at first day of employment. Part-time employees receive prorated sick leave benefits. Unused sick leave may accumulate up to a maximum of 30 days for operational safety personnel at Muttom Depot.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
