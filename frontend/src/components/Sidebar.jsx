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
  Train,
  X,
} from 'lucide-react';

export const MENU_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'documents', label: 'Document Management', icon: FolderKanban },
  { id: 'summarization', label: 'AI Summarization', icon: FileText },
  { id: 'ask-ai', label: 'Ask AI', icon: BotMessageSquare, badge: 'RAG' },
  { id: 'search', label: 'Smart Search', icon: Search },
  { id: 'knowledge-graph', label: 'Knowledge Graph', icon: Network },
  { id: 'document-memory', label: 'Intelligent Document Memory', icon: BrainCircuit, badge: 'Unique' },
  { id: 'conflict-detection', label: 'Document Conflict Detection', icon: GitCompare, badge: '3 Alerts' },
  { id: 'hidden-knowledge', label: 'Hidden Knowledge Discovery', icon: Lightbulb, badge: 'Patterns' },
  { id: 'compliance-alerts', label: 'Compliance & Alerts', icon: ShieldAlert, badge: '5 Active' },
  { id: 'department-workspace', label: 'Department Workspace', icon: Briefcase },
  { id: 'user-profile', label: 'User Profile', icon: UserCheck },
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'logout', label: 'Logout', icon: LogOut, isAction: true },
];

export default function Sidebar({
  isOpen,
  onClose,
  activePage,
  setActivePage,
  user,
  onLogout,
}) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop overlay for closing on click outside */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(10, 16, 32, 0.65)',
          backdropFilter: 'blur(4px)',
          zIndex: 90,
          transition: 'opacity 0.2s ease',
        }}
      />

      {/* Slide-out Sidebar Drawer */}
      <aside
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 300,
          height: '100vh',
          backgroundColor: '#101C35',
          color: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 100,
          boxShadow: '8px 0 30px rgba(0, 0, 0, 0.4)',
          borderRight: '1px solid rgba(39, 198, 181, 0.25)',
          animation: 'slideInLeft 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        }}
      >
        {/* Brand Header & Close Button */}
        <div
          style={{
            padding: '20px 22px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 10,
                background: 'linear-gradient(135deg, #27C6B5, #12213F)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 14px rgba(39, 198, 181, 0.35)',
              }}
            >
              <Train size={24} color="#FFFFFF" />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.15rem', letterSpacing: '-0.02em', color: '#FFFFFF' }}>
                MetroAI
              </div>
              <div style={{ fontSize: '0.68rem', color: '#27C6B5', fontWeight: 700, letterSpacing: '0.04em' }}>
                KNOWLEDGE HUB
              </div>
            </div>
          </div>

          {/* Close 3-lines menu button */}
          <button
            onClick={onClose}
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: 'none',
              borderRadius: 8,
              color: '#CBD5E1',
              cursor: 'pointer',
              padding: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.15s ease',
            }}
            title="Close Menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Menu Navigation List */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '16px 14px',
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
          }}
        >
          <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#64748B', letterSpacing: '0.06em', textTransform: 'uppercase', padding: '0 12px 6px 12px' }}>
            Operations & Knowledge
          </div>

          {MENU_ITEMS.map((item) => {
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
                    setActivePage(item.id);
                  }
                  onClose(); // Automatically close side drawer when option selected
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '11px 14px',
                  borderRadius: 10,
                  background: isActive
                    ? 'rgba(39, 198, 181, 0.18)'
                    : 'transparent',
                  color: isActive ? '#27C6B5' : isLogout ? '#FCA5A5' : '#E2E8F0',
                  border: 'none',
                  borderLeft: isActive ? '3px solid #27C6B5' : '3px solid transparent',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                  width: '100%',
                  textAlign: 'left',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = isLogout ? 'rgba(239, 68, 68, 0.15)' : 'rgba(255, 255, 255, 0.06)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }
                }}
              >
                <Icon size={19} color={isActive ? '#27C6B5' : isLogout ? '#EF4444' : '#94A3B8'} />
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span
                    style={{
                      fontSize: '0.85rem',
                      fontWeight: isActive ? 800 : 500,
                      color: isLogout ? '#FCA5A5' : isActive ? '#FFFFFF' : '#CBD5E1',
                    }}
                  >
                    {item.label}
                  </span>
                  {item.badge && (
                    <span
                      style={{
                        fontSize: '0.65rem',
                        padding: '2px 7px',
                        borderRadius: 999,
                        background:
                          item.badge.includes('Alert')
                            ? '#EF4444'
                            : item.badge === 'Unique'
                            ? '#B7A5F5'
                            : '#27C6B5',
                        color:
                          item.badge === 'Unique'
                            ? '#101C35'
                            : '#FFFFFF',
                        fontWeight: 800,
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* User Footer Profile */}
        <div
          style={{
            padding: '16px 20px',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            backgroundColor: 'rgba(10, 16, 32, 0.7)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              minWidth: 38,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #B7A5F5, #27C6B5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#101C35',
              fontWeight: 800,
              fontSize: '0.9rem',
            }}
          >
            {user?.full_name ? user.full_name[0].toUpperCase() : 'M'}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#FFFFFF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {user?.full_name || 'Station Controller'}
            </div>
            <div style={{ fontSize: '0.7rem', color: '#27C6B5', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {user?.department || 'Operations'}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
