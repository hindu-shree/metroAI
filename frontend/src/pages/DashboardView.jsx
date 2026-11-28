import React, { useEffect, useState } from 'react';
import { api } from '../api';
import {
  FileText,
  Upload,
  BotMessageSquare,
  Activity,
  Wrench,
  Shield,
  Sliders,
  Calendar,
  X,
  ChevronDown,
  AlertCircle,
  AlertTriangle,
  Info,
  Maximize2,
  ExternalLink,
  Train,
  CheckCircle2,
  Radio,
  Clock,
  Compass,
  Zap,
  ArrowRight,
  Sparkles,
  GitCompare,
  BrainCircuit,
  Layers,
} from 'lucide-react';

export default function DashboardView({ onNavigate, user }) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeRole, setActiveRole] = useState('Station Controller');
  const [notificationTab, setNotificationTab] = useState('ERROR');
  const [dateFilter, setDateFilter] = useState('Today');
  const [typeFilter, setTypeFilter] = useState('KMRL_SOP_Type - Rolling_Stock');
  const [jobFilter, setJobFilter] = useState('Batch_KMRL_20261127_01');

  const ROLES = [
    {
      id: 'Station Controller',
      dept: 'Operations',
      icon: Activity,
      desc: 'OCC dispatch, 180s headway, Edappally concourse, passenger flow & PA systems',
      station: 'JLN Stadium OCC & Edappally Station',
    },
    {
      id: 'Maintenance Engineer',
      dept: 'Engineering',
      icon: Wrench,
      desc: 'Alstom Metropolis bogie overhauls, turnout switches, VVVF inverters & third-rail tension',
      station: 'Muttom Maintenance Depot',
    },
    {
      id: 'Safety Officer',
      dept: 'Safety & Security',
      icon: Shield,
      desc: 'CMRS statutory compliance, emergency evacuation SOPs, hazard audits & conflict resolution',
      station: 'KMRL Safety Directorate',
    },
    {
      id: 'Operations Admin',
      dept: 'Management',
      icon: Sliders,
      desc: 'Multi-format ingestion pipeline, OCR readiness, user access control & knowledge graph',
      station: 'Revenue Tower Corporate OCC',
    },
  ];

  const KMRL_STATIONS = [
    { code: '01', name: 'Aluva', type: 'Terminal' },
    { code: '05', name: 'Muttom', type: 'Depot' },
    { code: '08', name: 'Kalamassery', type: 'Station' },
    { code: '10', name: 'Edappally', type: 'Station' },
    { code: '12', name: 'JLN Stadium', type: 'OCC' },
    { code: '16', name: 'MG Road', type: 'Station' },
    { code: '18', name: "Maharaja's", type: 'Station' },
    { code: '25', name: 'Thripunithura', type: 'Terminal' },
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

  const totalDocs = stats?.total_documents ?? 5;
  const processedDocs = stats?.processed_documents ?? 1;
  const pendingDocs = stats?.pending_documents ?? 4;

  const NOTIFICATIONS = {
    ERROR: [
      { id: 1, text: 'ESC-CJ-03: Comb plate sensor gap warning threshold exceeded (2.1mm) at Edappally', time: '12m ago', tag: 'CRITICAL' },
      { id: 2, text: 'Conflict detected: Speed directive 60km/h vs SOP-OPS-109 (Section 4 Aluva Curve)', time: '45m ago', tag: 'SAFETY' },
      { id: 3, text: 'Turnout Switch Point P-102 hydraulic tension sensor communication timeout (Muttom Yard)', time: '1h ago', tag: 'SIGNAL' },
    ],
    WARNING: [
      { id: 4, text: 'CMRS Statutory Safety Audit mandatory inspection verification due in 18 days', time: '2h ago', tag: 'AUDIT' },
      { id: 5, text: 'Trainset RS-08 VVVF Inverter filter overhaul approaching 30-day window', time: '4h ago', tag: 'MAINT' },
      { id: 6, text: 'Bilingual Malayalam PA announcement buffer threshold at 82% at JLN Stadium', time: '6h ago', tag: 'OCC' },
    ],
    INFO: [
      { id: 7, text: 'Batch ingestion completed: 5 KMRL operational SOPs indexed and classified', time: '10m ago', tag: 'PIPELINE' },
      { id: 8, text: 'Muttom Depot & JLN Stadium OCC telemetry synchronized successfully', time: '1h ago', tag: 'SYSTEM' },
      { id: 9, text: 'Knowledge Graph cross-linked 12 new traction power & brake nodes', time: '3h ago', tag: 'GRAPH' },
    ],
  };

  if (loading) {
    return (
      <div className="page-container" style={{ textAlign: 'center', padding: '60px 0', color: '#00A896', fontWeight: 600 }}>
        Loading KMRL Operations Command Dashboard...
      </div>
    );
  }

  return (
    <div className="page-container" style={{ maxWidth: 1400, margin: '0 auto', padding: '16px 24px' }}>
      {/* KMRL Corridor Status Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0B192C 0%, #152238 60%, #00A896 180%)',
          borderRadius: 14,
          padding: '16px 20px',
          color: '#FFFFFF',
          marginBottom: 18,
          boxShadow: '0 4px 18px rgba(11, 25, 44, 0.15)',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                background: 'rgba(39, 198, 181, 0.2)',
                border: '1px solid rgba(39, 198, 181, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Train size={20} color="#27C6B5" />
            </div>
            <div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, letterSpacing: '-0.01em' }}>
                Kochi Metro Rail Limited (KMRL) • Operations Command
              </div>
              <div style={{ fontSize: '0.74rem', color: '#94A3B8' }}>
                Mainline Corridor: Aluva ↔ Thripunithura (25 Elevated Stations • 28.2 km Network)
              </div>
            </div>
          </div>

          {/* Real-time Telemetry Indicators */}
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: '0.74rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.08)', padding: '5px 12px', borderRadius: 20 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#10B981', display: 'inline-block' }} />
              <span>Fleet: <strong>22/24 Active</strong></span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.08)', padding: '5px 12px', borderRadius: 20 }}>
              <Clock size={12} color="#27C6B5" />
              <span>Headway: <strong>180s</strong></span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.08)', padding: '5px 12px', borderRadius: 20 }}>
              <Zap size={12} color="#F59E0B" />
              <span>Traction: <strong>750V DC</strong></span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.08)', padding: '5px 12px', borderRadius: 20 }}>
              <Radio size={12} color="#27C6B5" />
              <span>CBTC: <strong>GoA2 Nominal</strong></span>
            </div>
          </div>
        </div>

        {/* Station Progression Visual Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'rgba(0, 0, 0, 0.25)',
            borderRadius: 8,
            padding: '10px 14px',
            overflowX: 'auto',
            gap: 12,
          }}
        >
          {KMRL_STATIONS.map((stn, idx) => (
            <div key={stn.code} style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: '50%',
                    background: idx === 3 ? '#27C6B5' : '#1E293B',
                    border: idx === 3 ? '2px solid #FFFFFF' : '1px solid #475569',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.62rem',
                    fontWeight: 800,
                    color: idx === 3 ? '#0B192C' : '#CBD5E1',
                  }}
                >
                  {stn.code}
                </div>
                <div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 700, color: idx === 3 ? '#27C6B5' : '#F8FAFC' }}>
                    {stn.name}
                  </div>
                  <div style={{ fontSize: '0.62rem', color: '#94A3B8' }}>{stn.type}</div>
                </div>
              </div>
              {idx < KMRL_STATIONS.length - 1 && (
                <div style={{ width: 28, height: 2, background: 'rgba(255,255,255,0.2)' }} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Top Filter Bar (Image 2 exact match) */}
      <div
        style={{
          background: '#FFFFFF',
          borderRadius: 12,
          padding: '10px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
          border: '1px solid #E2E8F0',
          marginBottom: 18,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', flex: 1 }}>
          <span style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0B192C', marginRight: 4 }}>
            Dashboard
          </span>

          {/* Filter Tag 1 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              background: '#F0FDFA',
              border: '1px solid #CCFBF1',
              borderRadius: 8,
              padding: '4px 10px',
              fontSize: '0.78rem',
              color: '#0F766E',
            }}
          >
            <span>{typeFilter}</span>
            <X size={13} style={{ cursor: 'pointer', color: '#0D9488' }} onClick={() => setTypeFilter('All KMRL SOPs')} />
            <span style={{ color: '#0D9488', borderLeft: '1px solid #99F6E4', paddingLeft: 6, fontSize: '0.72rem' }}>
              59 more ▾
            </span>
          </div>

          {/* Filter Tag 2 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              background: '#F8FAFC',
              border: '1px solid #CBD5E1',
              borderRadius: 8,
              padding: '4px 10px',
              fontSize: '0.78rem',
              color: '#334155',
            }}
          >
            <span>{jobFilter}</span>
            <X size={13} style={{ cursor: 'pointer', color: '#64748B' }} onClick={() => setJobFilter('All Batches')} />
            <span style={{ color: '#94A3B8', borderLeft: '1px solid #CBD5E1', paddingLeft: 6, fontSize: '0.72rem' }}>
              191 more ▾
            </span>
          </div>
        </div>

        {/* Date Selector & Apply Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              background: '#F8FAFC',
              border: '1px solid #CBD5E1',
              borderRadius: 8,
              padding: '6px 12px',
              fontSize: '0.78rem',
              color: '#334155',
            }}
          >
            <span>{dateFilter}</span>
            <Calendar size={14} color="#00A896" />
          </div>

          <button
            onClick={() => fetchStats()}
            style={{
              background: '#0B192C',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: 8,
              padding: '8px 20px',
              fontSize: '0.82rem',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'background 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#00A896')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#0B192C')}
          >
            Apply
          </button>
        </div>
      </div>

      {/* Top 3 Cards Row (Image 2 exact match with KMRL Palette) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.3fr 1fr 1fr',
          gap: 18,
          marginBottom: 18,
        }}
      >
        {/* Card 1: DOCUMENT COUNT */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 12,
            padding: '18px 20px',
            border: '1px solid #E2E8F0',
            boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {/* Card 1 Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <button
              onClick={() => onNavigate('documents')}
              style={{ background: 'none', border: 'none', color: '#00A896', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', padding: 0 }}
            >
              View Details
            </button>
            <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#475569', letterSpacing: '0.04em' }}>
              DOCUMENT COUNT
            </span>
            <button
              onClick={() => onNavigate('documents')}
              style={{ background: 'none', border: 'none', color: '#00A896', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', padding: 0 }}
            >
              Enlarge Chart
            </button>
          </div>

          {/* Card 1 Body with Donut Chart */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', gap: 20 }}>
            {/* Left Big Number */}
            <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#0B192C', minWidth: 40 }}>
              {totalDocs}
            </div>

            {/* SVG Donut Chart with KMRL Navy & Teal palette */}
            <div style={{ position: 'relative', width: 140, height: 140 }}>
              <svg width="140" height="140" viewBox="0 0 140 140">
                <circle cx="70" cy="70" r="48" fill="none" stroke="#E2E8F0" strokeWidth="24" />
                {/* Processed Arc (teal #00A896) */}
                <circle
                  cx="70"
                  cy="70"
                  r="48"
                  fill="none"
                  stroke="#27C6B5"
                  strokeWidth="24"
                  strokeDasharray="60 300"
                  strokeDashoffset="0"
                  transform="rotate(-90 70 70)"
                />
                {/* WIP manual Arc (deep navy #0B192C) */}
                <circle
                  cx="70"
                  cy="70"
                  r="48"
                  fill="none"
                  stroke="#0B192C"
                  strokeWidth="24"
                  strokeDasharray="200 300"
                  strokeDashoffset="-60"
                  transform="rotate(-90 70 70)"
                />
              </svg>
              {/* Badge 1 on arc */}
              <div
                style={{
                  position: 'absolute',
                  top: 24,
                  right: 12,
                  background: '#27C6B5',
                  color: '#FFFFFF',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  padding: '2px 6px',
                  borderRadius: 4,
                }}
              >
                {processedDocs}
              </div>
              {/* Badge 4 on arc */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 12,
                  left: 20,
                  background: '#0B192C',
                  color: '#FFFFFF',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  padding: '2px 6px',
                  borderRadius: 4,
                }}
              >
                {pendingDocs}
              </div>
            </div>

            {/* Legend */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.75rem', color: '#475569' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 12, height: 12, background: '#0B192C', borderRadius: 2 }} />
                <span>WIP manual</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 12, height: 12, background: '#1E3A8A', borderRadius: 2 }} />
                <span>WIP automatic</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 12, height: 12, background: '#27C6B5', borderRadius: 2 }} />
                <span>Processed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: STAGE WISE USER COUNT */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 12,
            padding: '18px 20px',
            border: '1px solid #E2E8F0',
            boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ marginBottom: 12 }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#475569', letterSpacing: '0.04em' }}>
              STAGE WISE USER COUNT
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.84rem', color: '#475569', fontWeight: 600 }}>Process Manually</span>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0B192C' }}>55</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.84rem', color: '#475569', fontWeight: 600 }}>Quality Control</span>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0B192C' }}>15</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.84rem', color: '#475569', fontWeight: 600 }}>Splitter</span>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0B192C' }}>53</span>
            </div>
          </div>
        </div>

        {/* Card 3: USERS */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 12,
            padding: '18px 20px',
            border: '1px solid #E2E8F0',
            boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#475569', letterSpacing: '0.04em' }}>
              USERS
            </span>
            <button
              onClick={() => onNavigate('settings')}
              style={{ background: 'none', border: 'none', color: '#00A896', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', padding: 0 }}
            >
              Allocate Users
            </button>
          </div>

          <div>
            <div style={{ fontSize: '0.82rem', color: '#64748B', fontWeight: 600, marginBottom: 8 }}>
              Active users
            </div>
            <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#0B192C' }}>
              4
            </div>
            <div style={{ fontSize: '0.74rem', color: '#00A896', fontWeight: 700, marginTop: 4 }}>
              ● Station Controller, Eng, Safety, Admin Online
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: JOB TYPE pipeline & NOTIFICATION widget (Image 2 exact match) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.9fr 1fr',
          gap: 18,
          marginBottom: 18,
        }}
      >
        {/* Left: JOB TYPE Pipeline Table */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 12,
            padding: '18px 20px',
            border: '1px solid #E2E8F0',
            boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#475569', letterSpacing: '0.04em' }}>
                JOB TYPE
              </span>
              <ChevronDown size={14} color="#64748B" />
            </div>
            <button
              onClick={() => onNavigate('documents')}
              style={{ background: 'none', border: 'none', color: '#00A896', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', padding: 0 }}
            >
              View Details
            </button>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center', fontSize: '0.74rem' }}>
              <thead>
                <tr style={{ background: '#F8FAFC', color: '#64748B', borderBottom: '1px solid #E2E8F0' }}>
                  <th style={{ padding: '8px 10px', textAlign: 'left', fontWeight: 700 }}>JOB TYPE ▾</th>
                  <th style={{ padding: '8px 8px', fontWeight: 700 }}>DOWNLOADED</th>
                  <th style={{ padding: '8px 8px', fontWeight: 700 }}>PROCESS MANUALLY</th>
                  <th style={{ padding: '8px 8px', fontWeight: 700 }}>QUALITY CONTROL</th>
                  <th style={{ padding: '8px 8px', fontWeight: 700 }}>MANUAL SPLIT</th>
                  <th style={{ padding: '8px 8px', fontWeight: 700 }}>IN PROCESS</th>
                  <th style={{ padding: '8px 8px', fontWeight: 700 }}>EXPORTED</th>
                  <th style={{ padding: '8px 8px', fontWeight: 700 }}>REJECT</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #F1F5F9' }}>
                  <td style={{ padding: '12px 10px', textAlign: 'left', fontWeight: 700, color: '#0B192C' }}>testBug</td>
                  <td style={{ padding: '12px 8px', color: '#64748B' }}>0</td>
                  <td style={{ padding: '12px 8px', color: '#0B192C', fontWeight: 700 }}>1</td>
                  <td style={{ padding: '12px 8px', color: '#64748B' }}>0</td>
                  <td style={{ padding: '12px 8px', color: '#64748B' }}>0</td>
                  <td style={{ padding: '12px 8px', color: '#64748B' }}>0</td>
                  <td style={{ padding: '12px 8px', color: '#64748B' }}>0</td>
                  <td style={{ padding: '12px 8px', color: '#64748B' }}>0</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #F1F5F9' }}>
                  <td style={{ padding: '12px 10px', textAlign: 'left', fontWeight: 700, color: '#0B192C' }}>copied</td>
                  <td style={{ padding: '12px 8px', color: '#64748B' }}>0</td>
                  <td style={{ padding: '12px 8px', color: '#0B192C', fontWeight: 700 }}>3</td>
                  <td style={{ padding: '12px 8px', color: '#64748B' }}>0</td>
                  <td style={{ padding: '12px 8px', color: '#64748B' }}>0</td>
                  <td style={{ padding: '12px 8px', color: '#64748B' }}>0</td>
                  <td style={{ padding: '12px 8px', color: '#64748B' }}>0</td>
                  <td style={{ padding: '12px 8px', color: '#64748B' }}>0</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #F1F5F9' }}>
                  <td style={{ padding: '12px 10px', textAlign: 'left', fontWeight: 700, color: '#0B192C' }}>_Prj_ST_Invoi...</td>
                  <td style={{ padding: '12px 8px', color: '#64748B' }}>0</td>
                  <td style={{ padding: '12px 8px', color: '#64748B' }}>0</td>
                  <td style={{ padding: '12px 8px', color: '#0B192C', fontWeight: 700 }}>1</td>
                  <td style={{ padding: '12px 8px', color: '#64748B' }}>0</td>
                  <td style={{ padding: '12px 8px', color: '#64748B' }}>0</td>
                  <td style={{ padding: '12px 8px', color: '#64748B' }}>0</td>
                  <td style={{ padding: '12px 8px', color: '#64748B' }}>0</td>
                </tr>
                <tr>
                  <td style={{ padding: '12px 10px', textAlign: 'left', fontWeight: 700, color: '#00A896' }}>KMRL_Muttom_SOP</td>
                  <td style={{ padding: '12px 8px', color: '#64748B' }}>0</td>
                  <td style={{ padding: '12px 8px', color: '#0B192C', fontWeight: 700 }}>1</td>
                  <td style={{ padding: '12px 8px', color: '#0B192C', fontWeight: 700 }}>1</td>
                  <td style={{ padding: '12px 8px', color: '#64748B' }}>0</td>
                  <td style={{ padding: '12px 8px', color: '#10B981', fontWeight: 700 }}>1</td>
                  <td style={{ padding: '12px 8px', color: '#64748B' }}>0</td>
                  <td style={{ padding: '12px 8px', color: '#64748B' }}>0</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: NOTIFICATION Widget */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 12,
            padding: '18px 20px',
            border: '1px solid #E2E8F0',
            boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#475569', letterSpacing: '0.04em' }}>
              NOTIFICATION
            </span>
            <button
              onClick={() => onNavigate('compliance-alerts')}
              style={{ background: 'none', border: 'none', color: '#00A896', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', padding: 0 }}
            >
              View All Notifications
            </button>
          </div>

          {/* Tab Bar (Image 2 exact match) */}
          <div style={{ display: 'flex', gap: 14, borderBottom: '1px solid #E2E8F0', marginBottom: 14 }}>
            <button
              onClick={() => setNotificationTab('ERROR')}
              style={{
                background: 'none',
                border: 'none',
                borderBottom: notificationTab === 'ERROR' ? '2px solid #EF4444' : '2px solid transparent',
                padding: '6px 4px',
                fontSize: '0.75rem',
                fontWeight: 700,
                color: notificationTab === 'ERROR' ? '#EF4444' : '#64748B',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              <span style={{ width: 3, height: 12, background: '#EF4444', borderRadius: 2 }} />
              ERROR
            </button>

            <button
              onClick={() => setNotificationTab('WARNING')}
              style={{
                background: 'none',
                border: 'none',
                borderBottom: notificationTab === 'WARNING' ? '2px solid #F59E0B' : '2px solid transparent',
                padding: '6px 4px',
                fontSize: '0.75rem',
                fontWeight: 700,
                color: notificationTab === 'WARNING' ? '#D97706' : '#64748B',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              <span style={{ width: 3, height: 12, background: '#F59E0B', borderRadius: 2 }} />
              WARNING
            </button>

            <button
              onClick={() => setNotificationTab('INFO')}
              style={{
                background: 'none',
                border: 'none',
                borderBottom: notificationTab === 'INFO' ? '2px solid #00A896' : '2px solid transparent',
                padding: '6px 4px',
                fontSize: '0.75rem',
                fontWeight: 700,
                color: notificationTab === 'INFO' ? '#00A896' : '#64748B',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              <span style={{ width: 3, height: 12, background: '#00A896', borderRadius: 2 }} />
              INFO
            </button>
          </div>

          {/* Notification Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
            {NOTIFICATIONS[notificationTab].map((item) => (
              <div
                key={item.id}
                style={{
                  padding: '10px 12px',
                  background: '#F8FAFC',
                  borderRadius: 8,
                  borderLeft: `3px solid ${
                    notificationTab === 'ERROR' ? '#EF4444' : notificationTab === 'WARNING' ? '#F59E0B' : '#00A896'
                  }`,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <span
                    style={{
                      fontSize: '0.65rem',
                      fontWeight: 800,
                      padding: '1px 6px',
                      borderRadius: 4,
                      background:
                        notificationTab === 'ERROR'
                          ? '#FEE2E2'
                          : notificationTab === 'WARNING'
                          ? '#FEF3C7'
                          : '#CCFBF1',
                      color:
                        notificationTab === 'ERROR'
                          ? '#DC2626'
                          : notificationTab === 'WARNING'
                          ? '#D97706'
                          : '#0F766E',
                    }}
                  >
                    {item.tag}
                  </span>
                  <span style={{ fontSize: '0.68rem', color: '#94A3B8' }}>{item.time}</span>
                </div>
                <div style={{ fontSize: '0.76rem', color: '#1E293B', lineHeight: 1.35 }}>
                  {item.text}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Role / Perspective Operational Priority Console */}
      <div
        style={{
          background: '#FFFFFF',
          borderRadius: 12,
          padding: '16px 20px',
          border: '1px solid #E2E8F0',
          boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#475569', textTransform: 'uppercase' }}>
              KMRL Operational Role:
            </span>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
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
                      border: isSelected ? '1px solid #0B192C' : '1px solid #CBD5E1',
                      background: isSelected ? '#0B192C' : '#FFFFFF',
                      color: isSelected ? '#FFFFFF' : '#334155',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <Icon size={12} color={isSelected ? '#27C6B5' : '#64748B'} />
                    <span>{r.id}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <button
              onClick={() => onNavigate('documents')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                background: '#0B192C',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: 6,
                padding: '6px 14px',
                fontSize: '0.75rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <Upload size={13} /> Upload Documents
            </button>
            <button
              onClick={() => onNavigate('ask-ai')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                background: '#F0FDFA',
                color: '#0F766E',
                border: '1px solid #99F6E4',
                borderRadius: 6,
                padding: '6px 14px',
                fontSize: '0.75rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <BotMessageSquare size={13} color="#00A896" /> Intelligent Q&A
            </button>
          </div>
        </div>

        {/* Dynamic metrics for selected role */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {activeRole === 'Station Controller' && (
            <>
              <div style={{ padding: '10px 14px', background: '#F8FAFC', borderRadius: 8, border: '1px solid #F1F5F9' }}>
                <div style={{ fontSize: '0.68rem', color: '#64748B' }}>Corridor Headway</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0B192C' }}>180s Nominal</div>
              </div>
              <div style={{ padding: '10px 14px', background: '#F8FAFC', borderRadius: 8, border: '1px solid #F1F5F9' }}>
                <div style={{ fontSize: '0.68rem', color: '#64748B' }}>Edappally Concourse Flow</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#166534' }}>Smooth / 12 AFCS Gates</div>
              </div>
              <div style={{ padding: '10px 14px', background: '#F8FAFC', borderRadius: 8, border: '1px solid #F1F5F9' }}>
                <div style={{ fontSize: '0.68rem', color: '#64748B' }}>Escalator ESC-CJ-03</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#D97706' }}>Sensor Alert / 2.1mm</div>
              </div>
              <div style={{ padding: '10px 14px', background: '#F8FAFC', borderRadius: 8, border: '1px solid #F1F5F9' }}>
                <div style={{ fontSize: '0.68rem', color: '#64748B' }}>Bilingual PA System</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#00A896' }}>Malayalam & English Active</div>
              </div>
            </>
          )}

          {activeRole === 'Maintenance Engineer' && (
            <>
              <div style={{ padding: '10px 14px', background: '#F8FAFC', borderRadius: 8, border: '1px solid #F1F5F9' }}>
                <div style={{ fontSize: '0.68rem', color: '#64748B' }}>Rolling Stock Availability</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0B192C' }}>96.5% (22/24 Trainsets)</div>
              </div>
              <div style={{ padding: '10px 14px', background: '#F8FAFC', borderRadius: 8, border: '1px solid #F1F5F9' }}>
                <div style={{ fontSize: '0.68rem', color: '#64748B' }}>VVVF Inverter Overhaul</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#DC2626' }}>Trainset RS-08 Due Soon</div>
              </div>
              <div style={{ padding: '10px 14px', background: '#F8FAFC', borderRadius: 8, border: '1px solid #F1F5F9' }}>
                <div style={{ fontSize: '0.68rem', color: '#64748B' }}>Turnout Switch P-102</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#D97706' }}>Tolerance Checked 2.0mm</div>
              </div>
              <div style={{ padding: '10px 14px', background: '#F8FAFC', borderRadius: 8, border: '1px solid #F1F5F9' }}>
                <div style={{ fontSize: '0.68rem', color: '#64748B' }}>Muttom Yard Stabling</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#166534' }}>Track 4 & 5 Clear</div>
              </div>
            </>
          )}

          {activeRole === 'Safety Officer' && (
            <>
              <div style={{ padding: '10px 14px', background: '#F8FAFC', borderRadius: 8, border: '1px solid #F1F5F9' }}>
                <div style={{ fontSize: '0.68rem', color: '#64748B' }}>CMRS Statutory Audit</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#DC2626' }}>18 Days Remaining</div>
              </div>
              <div style={{ padding: '10px 14px', background: '#F8FAFC', borderRadius: 8, border: '1px solid #F1F5F9' }}>
                <div style={{ fontSize: '0.68rem', color: '#64748B' }}>Zero Lost-Time Injury</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#166534' }}>412 Consecutive Days</div>
              </div>
              <div style={{ padding: '10px 14px', background: '#F8FAFC', borderRadius: 8, border: '1px solid #F1F5F9' }}>
                <div style={{ fontSize: '0.68rem', color: '#64748B' }}>Pending Verification</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#D97706' }}>{stats?.conflicts_count || 3} Conflicts Pending</div>
              </div>
              <div style={{ padding: '10px 14px', background: '#F8FAFC', borderRadius: 8, border: '1px solid #F1F5F9' }}>
                <div style={{ fontSize: '0.68rem', color: '#64748B' }}>Tunnel Evacuation Drill</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#00A896' }}>Bi-Monthly Current</div>
              </div>
            </>
          )}

          {activeRole === 'Operations Admin' && (
            <>
              <div style={{ padding: '10px 14px', background: '#F8FAFC', borderRadius: 8, border: '1px solid #F1F5F9' }}>
                <div style={{ fontSize: '0.68rem', color: '#64748B' }}>Supported File Formats</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0B192C' }}>PDF, DOCX, TXT, XLSX, CSV, EML</div>
              </div>
              <div style={{ padding: '10px 14px', background: '#F8FAFC', borderRadius: 8, border: '1px solid #F1F5F9' }}>
                <div style={{ fontSize: '0.68rem', color: '#64748B' }}>Ingestion Engine</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#166534' }}>100% Operational</div>
              </div>
              <div style={{ padding: '10px 14px', background: '#F8FAFC', borderRadius: 8, border: '1px solid #F1F5F9' }}>
                <div style={{ fontSize: '0.68rem', color: '#64748B' }}>OCR Engine Pipeline</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#00A896' }}>Malayalam & English</div>
              </div>
              <div style={{ padding: '10px 14px', background: '#F8FAFC', borderRadius: 8, border: '1px solid #F1F5F9' }}>
                <div style={{ fontSize: '0.68rem', color: '#64748B' }}>Knowledge Graph Nodes</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#6D28D9' }}>Cross-Linked & Synced</div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
