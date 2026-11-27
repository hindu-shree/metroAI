import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { Search, Sparkles, ArrowRight } from 'lucide-react';

export default function SmartSearchView({ initialQuery = 'escalator', onNavigate }) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedDept, setSelectedDept] = useState('All');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    if (initialQuery) {
      handleSearch(initialQuery);
    }
  }, [initialQuery]);

  const handleSearch = async (qToSend) => {
    const q = (qToSend || query).trim();
    if (!q) return;
    setLoading(true);
    setSearched(true);
    try {
      const res = await api.search(q, selectedDept);
      setResults(res.results || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const SAMPLE_QUERIES = [
    'escalator shear pin failure',
    'CBTC degraded mode speed ceiling',
    'tunnel evacuation ventilation protocol',
    'traction inverter summer overheating',
  ];

  return (
    <div className="page-container">
      {/* Header */}
      <div style={{ marginBottom: 16 }}>
        <h1 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#101C35', margin: 0 }}>
          Smart Search
        </h1>
      </div>

      {/* Search Input Card */}
      <div className="metro-card" style={{ padding: '16px 20px', marginBottom: 18 }}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch();
          }}
          style={{ display: 'flex', gap: 10, marginBottom: 10 }}
        >
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={16} color="#94A3B8" style={{ position: 'absolute', left: 14, top: 12 }} />
            <input
              type="text"
              placeholder="Search documents or operational procedures..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="metro-input"
              style={{ padding: '10px 14px 10px 38px', fontSize: '0.85rem' }}
            />
          </div>

          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="metro-input metro-select"
            style={{ width: 160, fontSize: '0.82rem' }}
          >
            <option value="All">All Departments</option>
            <option value="Operations">Operations</option>
            <option value="Engineering">Engineering</option>
            <option value="Safety & Security">Safety</option>
            <option value="HR & Finance">HR</option>
            <option value="Management">Management</option>
          </select>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
            style={{ padding: '0 20px', fontSize: '0.82rem' }}
          >
            {loading ? '...' : 'Search'}
          </button>
        </form>

        {/* Query Suggestions */}
        <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
          {SAMPLE_QUERIES.map((sq, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                setQuery(sq);
                handleSearch(sq);
              }}
              style={{
                background: '#F1F5F9',
                border: '1px solid #E2E8F0',
                padding: '3px 10px',
                borderRadius: 14,
                fontSize: '0.72rem',
                color: '#334155',
                cursor: 'pointer',
              }}
            >
              {sq}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div>
        {loading ? (
          <div style={{ padding: '40px 0', textAlign: 'center', color: '#27C6B5', fontWeight: 600 }}>
            Searching...
          </div>
        ) : searched && results.length === 0 ? (
          <div className="metro-card" style={{ textAlign: 'center', padding: '40px 20px', color: '#64748B' }}>
            No matches found for "{query}".
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {results.map((res) => (
              <div
                key={res.chunk_id}
                className="metro-card"
                style={{
                  padding: 16,
                  borderLeft: `4px solid ${res.relevance_score > 10 ? '#27C6B5' : '#B7A5F5'}`,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <div>
                    <span className="badge badge-teal" style={{ fontSize: '0.68rem', marginRight: 6 }}>{res.department}</span>
                    <strong style={{ fontSize: '0.95rem', color: '#101C35' }}>{res.document_title}</strong>
                    <span style={{ fontSize: '0.72rem', color: '#64748B', marginLeft: 8 }}>Page {res.page_number}</span>
                  </div>

                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0F766E' }}>
                    {res.relevance_score}% match
                  </div>
                </div>

                <div style={{ background: '#F8FAFC', padding: 10, borderRadius: 6, fontSize: '0.82rem', color: '#334155', marginBottom: 8 }}>
                  "{res.snippet}"
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                  <button
                    onClick={() => onNavigate('summarization', res.document_id)}
                    className="btn btn-primary"
                    style={{ padding: '4px 10px', fontSize: '0.72rem' }}
                  >
                    <Sparkles size={12} /> Summary
                  </button>
                  <button
                    onClick={() => onNavigate('documents')}
                    className="btn btn-outline"
                    style={{ padding: '4px 10px', fontSize: '0.72rem' }}
                  >
                    Document <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
