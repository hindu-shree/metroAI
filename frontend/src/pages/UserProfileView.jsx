import React, { useState } from 'react';
import { api } from '../api';
import {
  User,
  Mail,
  Building,
  Shield,
  KeyRound,
  Globe,
  Bell,
  CheckCircle2,
  AlertCircle,
  LogOut,
  Save,
} from 'lucide-react';

export default function UserProfileView({ user, onUpdateUser, onLogout }) {
  const [fullName, setFullName] = useState(user?.full_name || '');
  const [department, setDepartment] = useState(user?.department || 'Operations');
  const [langPref, setLangPref] = useState(user?.language_pref || 'en');

  // Password fields
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [profileMsg, setProfileMsg] = useState('');
  const [profileError, setProfileError] = useState('');
  const [passwordMsg, setPasswordMsg] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileMsg('');
    setProfileError('');
    try {
      const res = await api.updateProfile({
        full_name: fullName,
        department,
        language_pref: langPref,
      });
      onUpdateUser(res.user);
      setProfileMsg('Profile updated successfully!');
      setTimeout(() => setProfileMsg(''), 3000);
    } catch (err) {
      setProfileError(err.message || 'Failed to update profile');
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setPasswordError('New passwords do not match');
      return;
    }
    if (newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters');
      return;
    }
    setSavingPassword(true);
    setPasswordMsg('');
    setPasswordError('');
    try {
      await api.changePassword(currentPassword, newPassword);
      setPasswordMsg('Password changed successfully!');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => setPasswordMsg(''), 3000);
    } catch (err) {
      setPasswordError(err.message || 'Failed to change password');
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#101C35' }}>
          User Profile & Credentials
        </h1>
        <p style={{ color: '#64748B', fontSize: '0.85rem' }}>
          Manage your personal station credentials, operational department designation, and interface language preferences.
        </p>
      </div>

      <div className="grid-2" style={{ gridTemplateColumns: '1fr 1fr' }}>
        {/* Profile Details Form */}
        <div className="metro-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, paddingBottom: 16, borderBottom: '1px solid #E2E8F0' }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #101C35, #27C6B5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: '1.3rem',
              }}
            >
              {fullName ? fullName[0].toUpperCase() : 'M'}
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#101C35' }}>
                {user?.full_name || 'Station Controller'}
              </h3>
              <div style={{ fontSize: '0.78rem', color: '#64748B' }}>
                {user?.email} • <span style={{ color: '#0F766E', fontWeight: 600 }}>{user?.role}</span>
              </div>
            </div>
          </div>

          {profileMsg && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 8, background: '#ECFDF5', color: '#065F46', fontSize: '0.82rem', marginBottom: 16 }}>
              <CheckCircle2 size={16} /> {profileMsg}
            </div>
          )}
          {profileError && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 8, background: '#FEF2F2', color: '#991B1B', fontSize: '0.82rem', marginBottom: 16 }}>
              <AlertCircle size={16} /> {profileError}
            </div>
          )}

          <form onSubmit={handleProfileSubmit}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: 6 }}>
                Full Name
              </label>
              <div style={{ position: 'relative' }}>
                <User size={16} color="#94A3B8" style={{ position: 'absolute', left: 12, top: 12 }} />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="metro-input"
                  style={{ paddingLeft: 38 }}
                />
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: 6 }}>
                Metro Enterprise Email (Read Only)
              </label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} color="#94A3B8" style={{ position: 'absolute', left: 12, top: 12 }} />
                <input
                  type="email"
                  disabled
                  value={user?.email || ''}
                  className="metro-input"
                  style={{ paddingLeft: 38, background: '#F1F5F9', color: '#64748B' }}
                />
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: 6 }}>
                Department Workspace
              </label>
              <div style={{ position: 'relative' }}>
                <Building size={16} color="#94A3B8" style={{ position: 'absolute', left: 12, top: 12 }} />
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="metro-input metro-select"
                  style={{ paddingLeft: 38 }}
                >
                  <option value="Operations">Operations</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Safety & Security">Safety & Security</option>
                  <option value="HR & Finance">HR & Finance</option>
                  <option value="Management">Management</option>
                </select>
              </div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: 6 }}>
                Language Preference
              </label>
              <div style={{ position: 'relative' }}>
                <Globe size={16} color="#94A3B8" style={{ position: 'absolute', left: 12, top: 12 }} />
                <select
                  value={langPref}
                  onChange={(e) => setLangPref(e.target.value)}
                  className="metro-input metro-select"
                  style={{ paddingLeft: 38 }}
                >
                  <option value="en">English (Default)</option>
                  <option value="ml">മലയാളം (Malayalam AI Support)</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={savingProfile}
              className="btn btn-primary"
              style={{ width: '100%', borderRadius: 8 }}
            >
              <Save size={16} /> {savingProfile ? 'Updating Profile...' : 'Save Profile Changes'}
            </button>
          </form>
        </div>

        {/* Change Password Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="metro-card">
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#101C35', marginBottom: 14 }}>
              Update Security Password
            </h3>

            {passwordMsg && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 8, background: '#ECFDF5', color: '#065F46', fontSize: '0.82rem', marginBottom: 16 }}>
                <CheckCircle2 size={16} /> {passwordMsg}
              </div>
            )}
            {passwordError && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 8, background: '#FEF2F2', color: '#991B1B', fontSize: '0.82rem', marginBottom: 16 }}>
                <AlertCircle size={16} /> {passwordError}
              </div>
            )}

            <form onSubmit={handlePasswordSubmit}>
              <div style={{ marginBottom: 14 }}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#475569', marginBottom: 6 }}>
                  Current Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="metro-input"
                />
              </div>

              <div style={{ marginBottom: 14 }}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#475569', marginBottom: 6 }}>
                  New Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="metro-input"
                />
              </div>

              <div style={{ marginBottom: 18 }}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#475569', marginBottom: 6 }}>
                  Confirm New Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="metro-input"
                />
              </div>

              <button
                type="submit"
                disabled={savingPassword}
                className="btn btn-secondary"
                style={{ width: '100%', borderRadius: 8 }}
              >
                <KeyRound size={16} /> {savingPassword ? 'Updating Password...' : 'Update Password'}
              </button>
            </form>
          </div>

          {/* Logout Action Card */}
          <div className="metro-card" style={{ borderLeft: '4px solid #EF4444' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#101C35', marginBottom: 6 }}>
              End Session
            </h4>
            <p style={{ fontSize: '0.8rem', color: '#64748B', marginBottom: 14 }}>
              Safely log out of your current station console session.
            </p>
            <button
              onClick={onLogout}
              className="btn btn-danger"
              style={{ width: '100%', borderRadius: 8 }}
            >
              <LogOut size={16} /> Logout from MetroAI
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
