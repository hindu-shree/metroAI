import React from 'react';
import {
  LayoutDashboard,
  FolderKanban,
  FileText,
  BotMessageSquare,
  Search,
  Network,
  BrainCircuit,
  GitCompare,
  Lightbulb,
  ShieldAlert,
  Briefcase,
  UserCheck,
  Settings,
  LogOut,
} from 'lucide-react';

export const TAG_LINES = [
  {
    lineId: 1,
    category: 'Core & Retrieval',
    color: '#0F766E',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'documents', label: 'Document Management', icon: FolderKanban },
      { id: 'summarization', label: 'AI Summarization', icon: FileText },
      { id: 'ask-ai', label: 'Ask AI', icon: BotMessageSquare, badge: 'RAG' },
      { id: 'search', label: 'Smart Search', icon: Search },
    ],
  },
  {
    lineId: 2,
    category: 'AI Knowledge & Analysis',
    color: '#6D28D9',
    items: [
      { id: 'knowledge-graph', label: 'Knowledge Graph', icon: Network },
      { id: 'document-memory', label: 'Intelligent Document Memory', icon: BrainCircuit, badge: 'Unique' },
      { id: 'conflict-detection', label: 'Document Conflict Detection', icon: GitCompare, badge: '3 Alerts' },
      { id: 'hidden-knowledge', label: 'Hidden Knowledge Discovery', icon: Lightbulb, badge: 'Patterns' },
    ],
  },
  {
    lineId: 3,
    category: 'Operations & Settings',
    color: '#1E293B',
    items: [
      { id: 'compliance-alerts', label: 'Compliance & Alerts', icon: ShieldAlert, badge: '5 Active' },
      { id: 'department-workspace', label: 'Department Workspace', icon: Briefcase },
      { id: 'user-profile', label: 'User Profile', icon: UserCheck },
      { id: 'settings', label: 'Settings', icon: Settings },
      { id: 'logout', label: 'Logout', icon: LogOut, isAction: true },
    ],
  },
];

export default function TagBar3Lines({ activePage, onSelectPage, onLogout }) {
  return (
    <div
      style={{
        background: '#101C35',
        borderBottom: '2px solid rgba(39, 198, 181, 0.3)',
        padding: '12px 28px',
        boxShadow: '0 4px 20px rgba(10, 16, 32, 0.25)',
      }}
    >
      <div
        style={{
          maxWidth: 1440,
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        {TAG_LINES.map((line) => (
          <div
            key={line.lineId}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              flexWrap: 'wrap',
            }}
          >
            {/* Line Number & Category Pill */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '4px 10px',
                borderRadius: 6,
                background: 'rgba(255, 255, 255, 0.08)',
                color: '#94A3B8',
                fontSize: '0.68rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                minWidth: 150,
              }}
            >
              <span
                style={{
                  background: '#27C6B5',
                  color: '#101C35',
                  width: 16,
                  height: 16,
                  borderRadius: '50%',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.62rem',
                  fontWeight: 800,
                }}
              >
                {line.lineId}
              </span>
              <span>{line.category}</span>
            </div>

            {/* Tags on this Line */}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', flex: 1 }}>
              {line.items.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                const isLogout = item.id === 'logout';

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      if (isLogout) {
                        onLogout();
                      } else {
                        onSelectPage(item.id);
                      }
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 7,
                      padding: '7px 14px',
                      borderRadius: 20,
                      background: isActive
                        ? '#27C6B5'
                        : isLogout
                        ? 'rgba(239, 68, 68, 0.15)'
                        : 'rgba(255, 255, 255, 0.06)',
                      color: isActive
                        ? '#101C35'
                        : isLogout
                        ? '#FCA5A5'
                        : '#E2E8F0',
                      border: isActive
                        ? '1px solid #27C6B5'
                        : isLogout
                        ? '1px solid rgba(239, 68, 68, 0.35)'
                        : '1px solid rgba(255, 255, 255, 0.12)',
                      fontSize: '0.78rem',
                      fontWeight: isActive ? 800 : 600,
                      cursor: 'pointer',
                      transition: 'all 0.18s ease',
                      boxShadow: isActive
                        ? '0 2px 10px rgba(39, 198, 181, 0.4)'
                        : 'none',
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive && !isLogout) {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.14)';
                        e.currentTarget.style.borderColor = '#27C6B5';
                        e.currentTarget.style.color = '#FFFFFF';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive && !isLogout) {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.06)';
                        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
                        e.currentTarget.style.color = '#E2E8F0';
                      }
                    }}
                  >
                    <Icon
                      size={15}
                      color={
                        isActive
                          ? '#101C35'
                          : isLogout
                          ? '#EF4444'
                          : '#27C6B5'
                      }
                    />
                    <span>{item.label}</span>

                    {item.badge && (
                      <span
                        style={{
                          fontSize: '0.62rem',
                          fontWeight: 800,
                          padding: '1px 6px',
                          borderRadius: 999,
                          background: isActive
                            ? '#101C35'
                            : item.badge.includes('Alert')
                            ? '#EF4444'
                            : item.badge === 'Unique'
                            ? '#B7A5F5'
                            : '#27C6B5',
                          color: isActive
                            ? '#27C6B5'
                            : item.badge === 'Unique'
                            ? '#101C35'
                            : '#FFFFFF',
                        }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
