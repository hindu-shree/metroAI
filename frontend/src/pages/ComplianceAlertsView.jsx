import React, { useEffect, useState } from 'react';
import { api } from '../api';
import {
  Calendar,
  CheckCircle2,
} from 'lucide-react';

export default function ComplianceAlertsView({ onNavigate }) {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedSev, setSelectedSev] = useState('All');

  useEffect(() => {
    loadAlerts();
  }, [selectedDept, selectedSev]);

  const loadAlerts = async () => {
    try {
      setLoading(true);
      const res = await api.getAlerts(selectedDept, selectedSev);
      setAlerts(res.alerts || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAcknowledge = async (id) => {
    try {
      await api.acknowledgeAlert(id);
      loadAlerts();
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h1 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#101C35', margin: 0 }}>
          Compliance & Alerts
        </h1>

        {/* Filter Bar */}
        <div style={{ display: 'flex', gap: 10 }}>
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="metro-input metro-select"
            style={{ width: 140, fontSize: '0.78rem' }}
          >
            <option value="All">All Depts</option>
            <option value="Operations">Operations</option>
            <option value="Engineering">Engineering</option>
            <option value="Safety & Security">Safety</option>
            <option value="Management">Management</option>
          </select>

          <select
            value={selectedSev}
            onChange={(e) => setSelectedSev(e.target.value)}
            className="metro-input metro-select"
            style={{ width: 130, fontSize: '0.78rem' }}
          >
            <option value="All">All Severities</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
          </select>
        </div>
      </div>

      {/* Alerts List */}
      {loading ? (
        <div style={{ padding: '40px 0', textAlign: 'center', color: '#EF4444', fontSize: '0.85rem' }}>
          Loading alerts...
        </div>
      ) : alerts.length === 0 ? (
        <div className="metro-card" style={{ textAlign: 'center', padding: '40px 20px', color: '#64748B' }}>
          No active alerts.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {alerts.map((a) => {
            const isRead = a.is_read === 1;
            const isCritical = a.severity === 'Critical';

            return (
              <div
                key={a.id}
                className="metro-card"
                style={{
                  padding: '14px 18px',
                  borderLeft: `4px solid ${isRead ? '#CBD5E1' : isCritical ? '#EF4444' : '#F59E0B'}`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                    <span className="badge badge-danger" style={{ fontSize: '0.65rem' }}>{a.severity}</span>
                    <span className="badge badge-teal" style={{ fontSize: '0.65rem' }}>{a.department}</span>
                    <span style={{ fontSize: '0.72rem', color: '#64748B', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                      <Calendar size={12} /> Due: {a.due_date}
                    </span>
                  </div>

                  <strong style={{ fontSize: '0.92rem', color: '#101C35' }}>
                    {a.title}
                  </strong>
                </div>

                <div style={{ display: 'flex', gap: 6 }}>
                  {a.related_doc_id && (
                    <button
                      onClick={() => onNavigate('summarization', a.related_doc_id)}
                      className="btn btn-outline"
                      style={{ padding: '5px 10px', fontSize: '0.72rem' }}
                    >
                      View SOP
                    </button>
                  )}

                  {!isRead ? (
                    <button
                      onClick={() => handleAcknowledge(a.id)}
                      className="btn btn-primary"
                      style={{ padding: '5px 12px', fontSize: '0.72rem' }}
                    >
                      <CheckCircle2 size={13} /> Acknowledge
                    </button>
                  ) : (
                    <span style={{ fontSize: '0.72rem', color: '#10B981', fontWeight: 700 }}>
                      Done
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
