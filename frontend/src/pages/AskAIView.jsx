import React, { useEffect, useState, useRef } from 'react';
import { api } from '../api';
import {
  BotMessageSquare,
  Send,
  BookOpen,
  Trash2,
} from 'lucide-react';

export default function AskAIView({ initialQuestion }) {
  const [messages, setMessages] = useState([]);
  const [inputVal, setInputVal] = useState(initialQuestion || '');
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState('en');
  const [documents, setDocuments] = useState([]);
  const [filterDocId, setFilterDocId] = useState('');
  const chatEndRef = useRef(null);

  useEffect(() => {
    loadChatHistory();
    loadDocs();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const loadDocs = async () => {
    try {
      const res = await api.getDocuments();
      setDocuments(res.documents || []);
    } catch (e) {
      console.error(e);
    }
  };

  const loadChatHistory = async () => {
    try {
      const res = await api.getChatHistory();
      if (res.history?.length > 0) {
        const formatted = [];
        res.history.forEach((h) => {
          formatted.push({ sender: 'user', text: h.question, timestamp: h.timestamp });
          formatted.push({
            sender: 'ai',
            text: h.answer,
            references: h.references || [],
            timestamp: h.timestamp,
            language: h.language || 'en',
          });
        });
        setMessages(formatted);
      } else {
        setMessages([
          {
            sender: 'ai',
            text: 'Hello. Ask any question about metro SOPs, equipment tolerances, or emergency protocols.',
            references: [],
            language: 'en',
          },
        ]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSend = async (questionToSend) => {
    const q = (questionToSend || inputVal).trim();
    if (!q || loading) return;

    const userMsg = { sender: 'user', text: q, timestamp: new Date().toLocaleTimeString() };
    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setLoading(true);

    try {
      const res = await api.askAI(q, language, filterDocId ? Number(filterDocId) : null);
      const aiMsg = {
        sender: 'ai',
        text: res.answer,
        references: res.references || [],
        confidence: res.confidence,
        language: res.language,
        timestamp: new Date().toLocaleTimeString(),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: 'Error: ' + err.message,
          references: [],
          language: 'en',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = async () => {
    if (window.confirm('Clear chat history?')) {
      await api.clearChatHistory();
      setMessages([
        {
          sender: 'ai',
          text: 'History cleared. How can I help you?',
          references: [],
          language: 'en',
        },
      ]);
    }
  };

  const SUGGESTED_QUESTIONS = [
    { label: 'Escalator Comb Clearance', q: 'What is the clearance for escalator comb plates?', lang: 'en' },
    { label: 'CBTC Degraded Mode', q: 'What is the speed limit in CBTC degraded mode?', lang: 'en' },
    { label: 'Tunnel Evacuation', q: 'What is the tunnel evacuation protocol?', lang: 'en' },
    { label: 'എസ്കലേറ്റർ സുരക്ഷ', q: 'എസ്കലേറ്റർ സുരക്ഷാ നിർദ്ദേശങ്ങൾ എന്തൊക്കെയാണ്?', lang: 'ml' },
  ];

  return (
    <div className="page-container" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 68px)' }}>
      {/* Top Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h1 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#101C35', margin: 0 }}>
          Ask AI
        </h1>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <select
            value={filterDocId}
            onChange={(e) => setFilterDocId(e.target.value)}
            className="metro-input metro-select"
            style={{ width: 180, fontSize: '0.78rem' }}
          >
            <option value="">All Documents</option>
            {documents.map((d) => (
              <option key={d.id} value={d.id}>
                {d.title.substring(0, 24)}...
              </option>
            ))}
          </select>

          {/* Language Switch */}
          <div style={{ display: 'flex', background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 6, padding: 2 }}>
            <button
              onClick={() => setLanguage('en')}
              style={{
                background: language === 'en' ? '#27C6B5' : 'transparent',
                color: language === 'en' ? '#101C35' : '#64748B',
                fontWeight: 700,
                fontSize: '0.72rem',
                border: 'none',
                padding: '4px 10px',
                borderRadius: 4,
                cursor: 'pointer',
              }}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('ml')}
              style={{
                background: language === 'ml' ? '#B7A5F5' : 'transparent',
                color: language === 'ml' ? '#101C35' : '#64748B',
                fontWeight: 700,
                fontSize: '0.72rem',
                border: 'none',
                padding: '4px 10px',
                borderRadius: 4,
                cursor: 'pointer',
              }}
            >
              ML
            </button>
          </div>

          <button
            onClick={handleClear}
            className="btn btn-outline"
            style={{ padding: '6px 10px', fontSize: '0.74rem' }}
            title="Clear Chat"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      {/* Suggested Questions */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 12, flexWrap: 'wrap' }}>
        {SUGGESTED_QUESTIONS.map((s, idx) => (
          <button
            key={idx}
            onClick={() => {
              setLanguage(s.lang);
              handleSend(s.q);
            }}
            style={{
              background: '#FFFFFF',
              border: '1px solid #E2E8F0',
              padding: '3px 10px',
              borderRadius: 14,
              fontSize: '0.72rem',
              color: '#334155',
              cursor: 'pointer',
              fontWeight: 500,
            }}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Messages Scroll Area */}
      <div
        className="metro-card"
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: 16,
          marginBottom: 12,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          background: '#FAFAFD',
        }}
      >
        {messages.map((m, idx) => {
          const isUser = m.sender === 'user';
          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                justifyContent: isUser ? 'flex-end' : 'flex-start',
                gap: 8,
              }}
            >
              <div style={{ maxWidth: '80%' }}>
                <div
                  style={{
                    padding: '10px 14px',
                    borderRadius: isUser ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
                    background: isUser ? '#101C35' : '#FFFFFF',
                    color: isUser ? '#FFFFFF' : '#1E293B',
                    border: isUser ? 'none' : '1px solid #E2E8F0',
                    fontSize: '0.84rem',
                    lineHeight: 1.5,
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  {m.text}
                </div>

                {!isUser && m.references && m.references.length > 0 && (
                  <div
                    style={{
                      marginTop: 6,
                      background: 'rgba(39, 198, 181, 0.08)',
                      borderRadius: 6,
                      padding: '6px 10px',
                      fontSize: '0.72rem',
                      color: '#0F766E',
                    }}
                  >
                    <strong>Source:</strong> {m.references[0].document_title} (Page {m.references[0].page_number})
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {loading && (
          <div style={{ color: '#64748B', fontSize: '0.78rem', padding: '6px 0' }}>
            Thinking...
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Form */}
      <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} style={{ display: 'flex', gap: 8 }}>
        <input
          type="text"
          placeholder={language === 'ml' ? 'ചോദ്യം ഇവിടെ ചോദിക്കുക...' : 'Ask a question...'}
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          className="metro-input"
          style={{ flex: 1, padding: '10px 14px', borderRadius: 8, fontSize: '0.84rem' }}
        />
        <button
          type="submit"
          disabled={loading || !inputVal.trim()}
          className="btn btn-primary"
          style={{ padding: '0 18px', borderRadius: 8 }}
        >
          <Send size={15} />
        </button>
      </form>
    </div>
  );
}
