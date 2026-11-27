import React, { useState } from 'react';
import { Search, Globe, Bell, Shield, ChevronRight, Menu } from 'lucide-react';

export default function Navbar({
  activePage,
  pageTitle,
  user,
  onSearch,
  alertsCount = 5,
  currentLang = 'en',
  onToggleLang,
  onOpenAlerts,
  onToggleSidebar,
}) {
  const [searchVal, setSearchVal] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      onSearch(searchVal.trim());
    }
  };

  return (
    <header
      style={{
        height: 64,
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid #E2E8F0',
        padding: '0 28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 40,
        boxShadow: '0 1px 3px rgba(10, 17, 40, 0.04)',
      }}
    >
      {/* Left: 3-line hamburger menu button & Breadcrumbs */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <button
          onClick={onToggleSidebar}
          style={{
            background: '#F1F5F9',
            border: '1px solid #CBD5E1',
            borderRadius: 8,
            width: 38,
            height: 38,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#101C35',
            transition: 'all 0.15s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(39, 198, 181, 0.15)';
            e.currentTarget.style.borderColor = '#27C6B5';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#F1F5F9';
            e.currentTarget.style.borderColor = '#CBD5E1';
          }}
          title="Open Menu (3 Lines)"
        >
          <Menu size={20} color="#101C35" />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: 600 }}>MetroAI</span>
          <ChevronRight size={14} color="#94A3B8" />
          <h2 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#101C35', margin: 0 }}>
            {pageTitle}
          </h2>
        </div>

        {/* Live System Indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '3px 10px', borderRadius: 999, background: '#ECFDF5', border: '1px solid #A7F3D0', fontSize: '0.68rem', color: '#065F46', fontWeight: 700, marginLeft: 6 }}>
          <span className="pulse-dot" style={{ width: 6, height: 6 }} />
          <span>CBTC ONLINE</span>
        </div>
      </div>

      {/* Center Search Bar */}
      <form onSubmit={handleSearchSubmit} style={{ flex: 1, maxWidth: 420, margin: '0 20px' }}>
        <div style={{ position: 'relative' }}>
          <Search size={15} color="#94A3B8" style={{ position: 'absolute', left: 14, top: 10 }} />
          <input
            type="text"
            placeholder="Search documents, SOPs, escalator faults, CBTC..."
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            style={{
              width: '100%',
              padding: '8px 14px 8px 36px',
              borderRadius: 20,
              border: '1px solid #E2E8F0',
              backgroundColor: '#F8FAFC',
              fontSize: '0.82rem',
              color: '#101C35',
              outline: 'none',
              transition: 'all 0.18s ease',
            }}
          />
        </div>
      </form>

      {/* Right Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {/* Language Switcher */}
        <button
          onClick={onToggleLang}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '5px 12px',
            borderRadius: 20,
            background: currentLang === 'ml' ? 'rgba(183, 165, 245, 0.2)' : '#F1F5F9',
            border: currentLang === 'ml' ? '1px solid #B7A5F5' : '1px solid #E2E8F0',
            color: currentLang === 'ml' ? '#6D28D9' : '#334155',
            fontSize: '0.76rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
          title="Toggle Language"
        >
          <Globe size={13} color={currentLang === 'ml' ? '#6D28D9' : '#64748B'} />
          <span>{currentLang === 'ml' ? 'മലയാളം' : 'EN'}</span>
        </button>

        {/* Alerts Bell */}
        <button
          onClick={onOpenAlerts}
          style={{
            position: 'relative',
            background: '#F1F5F9',
            border: 'none',
            borderRadius: '50%',
            width: 36,
            height: 36,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#101C35',
          }}
          title="Alerts"
        >
          <Bell size={17} />
          {alertsCount > 0 && (
            <span
              style={{
                position: 'absolute',
                top: -2,
                right: -2,
                background: '#EF4444',
                color: '#FFFFFF',
                fontSize: '0.62rem',
                fontWeight: 800,
                width: 17,
                height: 17,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid #FFFFFF',
              }}
            >
              {alertsCount}
            </span>
          )}
        </button>

        {/* Department Badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 12px',
            borderRadius: 8,
            background: 'rgba(39, 198, 181, 0.12)',
            border: '1px solid rgba(39, 198, 181, 0.3)',
          }}
        >
          <Shield size={13} color="#27C6B5" />
          <span style={{ fontSize: '0.76rem', fontWeight: 700, color: '#0F766E' }}>
            {user?.department || 'Operations'}
          </span>
        </div>
      </div>
    </header>
  );
}
