import React, { useState, useEffect } from 'react';
import { api, getStoredUser, setAuthToken, setStoredUser } from './api';
import Metro3DLogin from './components/Metro3DLogin';
import Sidebar, { MENU_ITEMS } from './components/Sidebar';
import Navbar from './components/Navbar';

import DashboardView from './pages/DashboardView';
import DocumentManagementView from './pages/DocumentManagementView';
import AISummarizationView from './pages/AISummarizationView';
import AskAIView from './pages/AskAIView';
import SmartSearchView from './pages/SmartSearchView';
import KnowledgeGraphView from './pages/KnowledgeGraphView';
import IntelligentDocumentMemoryView from './pages/IntelligentDocumentMemoryView';
import DocumentConflictDetectionView from './pages/DocumentConflictDetectionView';
import HiddenKnowledgeDiscoveryView from './pages/HiddenKnowledgeDiscoveryView';
import ComplianceAlertsView from './pages/ComplianceAlertsView';
import DepartmentWorkspaceView from './pages/DepartmentWorkspaceView';
import UserProfileView from './pages/UserProfileView';
import SettingsView from './pages/SettingsView';

export default function App() {
  const [user, setUser] = useState(getStoredUser());
  const [activePage, setActivePage] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [navParam, setNavParam] = useState(null);
  const [alertsCount, setAlertsCount] = useState(5);
  const [currentLang, setCurrentLang] = useState('en');

  useEffect(() => {
    if (user) {
      loadAlertsCount();
    }
  }, [user]);

  const loadAlertsCount = async () => {
    try {
      const res = await api.getAlerts();
      const unread = res.alerts?.filter((a) => a.is_read === 0).length || 0;
      setAlertsCount(unread);
    } catch (e) {
      console.error(e);
    }
  };

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setActivePage('dashboard');
  };

  const handleLogout = () => {
    api.logout();
    setUser(null);
    setIsSidebarOpen(false);
  };

  const handleNavigate = (page, param = null) => {
    setActivePage(page);
    setNavParam(param);
  };

  const handleSearchFromNavbar = (query) => {
    setActivePage('search');
    setNavParam(query);
  };

  const handleToggleLang = () => {
    const next = currentLang === 'en' ? 'ml' : 'en';
    setCurrentLang(next);
  };

  const handleToggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  if (!user) {
    return <Metro3DLogin onLoginSuccess={handleLoginSuccess} />;
  }

  const currentPageItem = MENU_ITEMS.find((m) => m.id === activePage) || MENU_ITEMS[0];

  return (
    <div className="app-container" style={{ position: 'relative', width: '100vw', minHeight: '100vh' }}>
      {/* Slide-out Sidebar Drawer (Revealed when 3 lines button is clicked) */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activePage={activePage}
        setActivePage={(p) => handleNavigate(p)}
        user={user}
        onLogout={handleLogout}
      />

      {/* Main Content Area (Clean Full-Width Dashboard) */}
      <div className="main-content" style={{ width: '100%' }}>
        <Navbar
          activePage={activePage}
          pageTitle={currentPageItem.label}
          user={user}
          onSearch={handleSearchFromNavbar}
          alertsCount={alertsCount}
          currentLang={currentLang}
          onToggleLang={handleToggleLang}
          onOpenAlerts={() => handleNavigate('compliance-alerts')}
          onToggleSidebar={handleToggleSidebar}
        />

        {/* View Router */}
        {activePage === 'dashboard' && (
          <DashboardView onNavigate={handleNavigate} user={user} />
        )}
        {activePage === 'documents' && (
          <DocumentManagementView onNavigate={handleNavigate} />
        )}
        {activePage === 'summarization' && (
          <AISummarizationView initialDocId={navParam} />
        )}
        {activePage === 'ask-ai' && (
          <AskAIView initialQuestion={typeof navParam === 'string' ? navParam : ''} />
        )}
        {activePage === 'search' && (
          <SmartSearchView
            initialQuery={typeof navParam === 'string' ? navParam : 'escalator'}
            onNavigate={handleNavigate}
          />
        )}
        {activePage === 'knowledge-graph' && (
          <KnowledgeGraphView onNavigate={handleNavigate} />
        )}
        {activePage === 'document-memory' && (
          <IntelligentDocumentMemoryView onNavigate={handleNavigate} />
        )}
        {activePage === 'conflict-detection' && (
          <DocumentConflictDetectionView onNavigate={handleNavigate} />
        )}
        {activePage === 'hidden-knowledge' && (
          <HiddenKnowledgeDiscoveryView onNavigate={handleNavigate} />
        )}
        {activePage === 'compliance-alerts' && (
          <ComplianceAlertsView onNavigate={handleNavigate} />
        )}
        {activePage === 'department-workspace' && (
          <DepartmentWorkspaceView onNavigate={handleNavigate} user={user} />
        )}
        {activePage === 'user-profile' && (
          <UserProfileView user={user} onUpdateUser={setUser} onLogout={handleLogout} />
        )}
        {activePage === 'settings' && <SettingsView />}
      </div>
    </div>
  );
}
