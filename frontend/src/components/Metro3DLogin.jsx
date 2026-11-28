import React, { useState } from 'react';
import { api } from '../api';
import {
  Train,
  Shield,
  KeyRound,
  Mail,
  User,
  ArrowRight,
  Lock,
  CheckCircle2,
  AlertCircle,
  Activity,
  Layers,
  ChevronDown,
  Sparkles,
  Radio,
  MapPin,
  Clock,
  Compass,
  UserPlus,
  LogIn,
} from 'lucide-react';

export default function Metro3DLogin({ onLoginSuccess }) {
  // Mode: 'login' | 'register'
  const [authMode, setAuthMode] = useState('login');

  // Login Form State
  const [department, setDepartment] = useState('Operations');
  const [email, setEmail] = useState('operator@metro.gov');
  const [password, setPassword] = useState('metro123');

  // Register / New Login Form State
  const [regFullName, setRegFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regDepartment, setRegDepartment] = useState('Operations');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [imgLoaded, setImgLoaded] = useState(false);

  const DEPARTMENTS = [
    {
      id: 'Operations',
      label: 'Operations',
      role: 'Chief Station Controller',
      email: 'operator@metro.gov',
      desc: 'OCC dispatch, headway, Aluva-Thripunithura line & PA announcements',
      station: 'Edappally (PE-10)',
    },
    {
      id: 'Engineering',
      label: 'Engineering',
      role: 'Senior Maintenance Lead',
      email: 'engineer@metro.gov',
      desc: 'Rolling stock, 750V DC third rail, turnout switches & Muttom Depot',
      station: 'Muttom Depot & Yard',
    },
    {
      id: 'Safety',
      label: 'Safety',
      role: 'Safety Compliance Officer',
      email: 'safety@metro.gov',
      desc: 'CMRS statutory compliance, emergency evacuation SOPs & hazard logs',
      station: 'JLN Stadium OCC',
    },
    {
      id: 'Executive',
      label: 'Executive',
      role: 'Operations Director',
      email: 'director@metro.gov',
      desc: 'Multi-department oversight, SLA analytics & cross-functional audits',
      station: 'KMRL Revenue Tower',
    },
  ];

  const handleDepartmentChange = (deptId) => {
    setDepartment(deptId);
    const matched = DEPARTMENTS.find((d) => d.id === deptId);
    if (matched) {
      setEmail(matched.email);
      setPassword('metro123');
      setError('');
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);

    try {
      const res = await api.login(email.trim(), password);
      onLoginSuccess(res.user);
    } catch (err) {
      setError(err.message || 'Invalid credentials. Please verify your official KMRL credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!regFullName.trim() || !regEmail.trim() || !regPassword) {
      setError('Please fill in all required fields.');
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setError('Passwords do not match. Please verify your password confirmation.');
      return;
    }
    if (regPassword.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);

    try {
      const res = await api.register({
        full_name: regFullName.trim(),
        email: regEmail.trim(),
        password: regPassword,
        confirm_password: regConfirmPassword,
        department: regDepartment,
      });
      setSuccessMsg('New account created successfully! Entering console...');
      setTimeout(() => {
        onLoginSuccess(res.user);
      }, 500);
    } catch (err) {
      setError(err.message || 'Failed to create new login account. The email may already be registered.');
    } finally {
      setLoading(false);
    }
  };

  const activeDept = DEPARTMENTS.find((d) => d.id === department) || DEPARTMENTS[0];

  return (
    <div
      style={{
        width: '100vw',
        minHeight: '100vh',
        backgroundColor: '#070D1A',
        backgroundImage: 'radial-gradient(circle at 15% 25%, #0B1E38 0%, #070D1A 60%, #040810 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        position: 'relative',
        overflowX: 'hidden',
        padding: '24px 16px',
      }}
    >
      {/* Background Subtle Rail Glow Lines */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.12,
          backgroundImage: `
            radial-gradient(circle at 85% 20%, rgba(39, 198, 181, 0.45) 0%, transparent 45%),
            radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.35) 0%, transparent 55%)
          `,
          pointerEvents: 'none',
        }}
      />

      {/* Top Header Branding Banner */}
      <div
        style={{
          width: '100%',
          maxWidth: 1040,
          marginBottom: 16,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {/* Logo mark */}
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: 'linear-gradient(135deg, #00A896 0%, #028090 50%, #0B192C 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(0, 168, 150, 0.4)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
            }}
          >
            <Train size={24} color="#FFFFFF" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: '1.45rem', fontWeight: 900, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
                MetroAI
              </span>
              <span
                style={{
                  fontSize: '0.66rem',
                  fontWeight: 800,
                  color: '#27C6B5',
                  background: 'rgba(39, 198, 181, 0.14)',
                  padding: '2px 8px',
                  borderRadius: 20,
                  border: '1px solid rgba(39, 198, 181, 0.3)',
                  letterSpacing: '0.04em',
                }}
              >
                OPERATIONS CONSOLE
              </span>
            </div>
            <div style={{ fontSize: '0.78rem', color: '#94A3B8', fontWeight: 500 }}>
              Kochi Metro Rail Limited (KMRL) • Operations & Maintenance Division
            </div>
          </div>
        </div>

        {/* Live Network Telemetry Badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'rgba(15, 23, 42, 0.75)',
            border: '1px solid rgba(39, 198, 181, 0.25)',
            borderRadius: 30,
            padding: '6px 14px',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.25)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.74rem', color: '#27C6B5', fontWeight: 700 }}>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#10B981',
                boxShadow: '0 0 8px #10B981',
                display: 'inline-block',
              }}
            />
            CBTC Radio Online
          </div>
          <span style={{ color: '#475569' }}>|</span>
          <span style={{ fontSize: '0.72rem', color: '#CBD5E1', fontWeight: 600 }}>
            Aluva ↔ Thripunithura Corridor
          </span>
        </div>
      </div>

      {/* Main Dual-Pane Card Container (Image on Left + Form on Right) */}
      <div
        style={{
          width: '100%',
          maxWidth: 1040,
          backgroundColor: '#FFFFFF',
          borderRadius: 18,
          boxShadow: '0 25px 70px rgba(0, 0, 0, 0.55)',
          display: 'grid',
          gridTemplateColumns: '1.15fr 1.05fr',
          overflow: 'hidden',
          minHeight: 580,
          zIndex: 10,
          border: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        {/* Left Side: Authentic Kochi Metro Train & Platform Photograph with Navy/Teal Overlay */}
        <div
          style={{
            position: 'relative',
            backgroundColor: '#0B192C',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '28px',
            overflow: 'hidden',
            minHeight: 480,
          }}
        >
          {/* Authentic Kochi Metro Train Photograph (Wikimedia Commons CC BY-SA 4.0 - Kochi Metro Train in Station) */}
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Kochi_Metro_Train_in_Station.jpg/1280px-Kochi_Metro_Train_in_Station.jpg"
            alt="Kochi Metro Train at Station Platform"
            onLoad={() => setImgLoaded(true)}
            onError={(e) => {
              e.currentTarget.src =
                'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/A_Kochi_Metro_train_at_Ernakulam_South_station%2C_Sep_2019.jpg/1280px-A_Kochi_Metro_train_at_Ernakulam_South_station%2C_Sep_2019.jpg';
            }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 40%',
              transition: 'opacity 0.5s ease',
              opacity: imgLoaded ? 0.95 : 0.4,
            }}
          />

          {/* Dark Navy Overlay with Teal Glow Gradients */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `
                linear-gradient(180deg, 
                  rgba(11, 25, 44, 0.55) 0%, 
                  rgba(7, 13, 26, 0.72) 50%, 
                  rgba(7, 13, 26, 0.94) 100%
                ),
                radial-gradient(circle at 10% 90%, rgba(0, 168, 150, 0.35) 0%, transparent 60%)
              `,
              pointerEvents: 'none',
            }}
          />

          {/* Top Overlay: Station Board & Platform Information */}
          <div style={{ position: 'relative', zIndex: 2 }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                background: 'rgba(11, 25, 44, 0.85)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(39, 198, 181, 0.35)',
                borderRadius: 8,
                padding: '8px 14px',
                marginBottom: 12,
                boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  background: '#27C6B5',
                  boxShadow: '0 0 8px #27C6B5',
                }}
              />
              <div>
                <div style={{ fontSize: '0.68rem', fontWeight: 700, color: '#27C6B5', letterSpacing: '0.04em' }}>
                  KOCHI METRO STATION
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 900, color: '#FFFFFF', letterSpacing: '0.02em' }}>
                  ഇടപ്പള്ളി / EDAPPALLY (PE-10)
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: '0.74rem',
                color: '#CBD5E1',
                background: 'rgba(0, 0, 0, 0.5)',
                backdropFilter: 'blur(4px)',
                padding: '4px 10px',
                borderRadius: 6,
                maxWidth: 'fit-content',
              }}
            >
              <Compass size={13} color="#27C6B5" />
              <span>Platform 1 • Towards Thripunithura • Next: JLN Stadium</span>
            </div>
          </div>

          {/* Bottom Overlay: Station-Themed Operational Telemetry & Infrastructure */}
          <div style={{ position: 'relative', zIndex: 2 }}>
            <div
              style={{
                background: 'rgba(11, 25, 44, 0.88)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(39, 198, 181, 0.3)',
                borderRadius: 12,
                padding: '14px 16px',
                marginBottom: 12,
                boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#27C6B5', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                  Rolling Stock Telemetry
                </span>
                <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#A7F3D0', background: 'rgba(16, 185, 129, 0.2)', padding: '2px 8px', borderRadius: 12 }}>
                  GoA2 CBTC NORMAL
                </span>
              </div>

              <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#FFFFFF', marginBottom: 6 }}>
                Alstom Metropolis 3-Car Trainset #12
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, fontSize: '0.7rem' }}>
                <div style={{ background: 'rgba(255,255,255,0.06)', padding: '6px 8px', borderRadius: 6 }}>
                  <div style={{ color: '#94A3B8', fontSize: '0.64rem' }}>Traction Power</div>
                  <div style={{ color: '#F8FAFC', fontWeight: 700 }}>750V DC 3rd Rail</div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.06)', padding: '6px 8px', borderRadius: 6 }}>
                  <div style={{ color: '#94A3B8', fontSize: '0.64rem' }}>Headway</div>
                  <div style={{ color: '#F8FAFC', fontWeight: 700 }}>180 sec</div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.06)', padding: '6px 8px', borderRadius: 6 }}>
                  <div style={{ color: '#94A3B8', fontSize: '0.64rem' }}>Depot / OCC</div>
                  <div style={{ color: '#27C6B5', fontWeight: 700 }}>Muttom Yard</div>
                </div>
              </div>
            </div>

            <div style={{ fontSize: '0.72rem', color: '#94A3B8', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>25 Stations • 28.2 km Viaduct Network</span>
              <span style={{ color: '#27C6B5', fontWeight: 600 }}>Kochi, Kerala, India</span>
            </div>
          </div>
        </div>

        {/* Right Side: Professional Login / Register Form */}
        <div
          style={{
            padding: '34px 32px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background: '#FFFFFF',
            overflowY: 'auto',
          }}
        >
          <div>
            {/* Mode Switcher Pill (Sign In | Create New Login) */}
            <div
              style={{
                display: 'flex',
                background: '#F1F5F9',
                borderRadius: 24,
                padding: '3px',
                border: '1px solid #E2E8F0',
                marginBottom: 18,
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setAuthMode('login');
                  setError('');
                  setSuccessMsg('');
                }}
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  padding: '7px 12px',
                  borderRadius: 20,
                  border: 'none',
                  background: authMode === 'login' ? '#0B192C' : 'transparent',
                  color: authMode === 'login' ? '#FFFFFF' : '#64748B',
                  fontWeight: 700,
                  fontSize: '0.78rem',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                <LogIn size={13} /> Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('register');
                  setError('');
                  setSuccessMsg('');
                }}
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  padding: '7px 12px',
                  borderRadius: 20,
                  border: 'none',
                  background: authMode === 'register' ? '#00A896' : 'transparent',
                  color: authMode === 'register' ? '#FFFFFF' : '#64748B',
                  fontWeight: 700,
                  fontSize: '0.78rem',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                <UserPlus size={13} /> Create New Login
              </button>
            </div>

            {/* Form Header */}
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#00A896', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {authMode === 'login' ? 'KMRL Operations Access' : 'New User Onboarding'}
                </span>
              </div>
              <h1 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0B192C', margin: '0 0 4px 0', letterSpacing: '-0.02em' }}>
                {authMode === 'login' ? 'Sign In to MetroAI' : 'Create New Login Account'}
              </h1>
              <p style={{ color: '#64748B', fontSize: '0.78rem', margin: 0 }}>
                {authMode === 'login'
                  ? 'Select your department or sign in with your credentials.'
                  : 'Register your official credentials to access KMRL operational SOPs.'}
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 12px',
                  borderRadius: 8,
                  background: '#FEF2F2',
                  border: '1px solid #FCA5A5',
                  color: '#B91C1C',
                  fontSize: '0.76rem',
                  marginBottom: 14,
                }}
              >
                <AlertCircle size={14} />
                <span>{error}</span>
              </div>
            )}

            {/* Success Message */}
            {successMsg && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 12px',
                  borderRadius: 8,
                  background: '#ECFDF5',
                  border: '1px solid #A7F3D0',
                  color: '#065F46',
                  fontSize: '0.76rem',
                  marginBottom: 14,
                }}
              >
                <CheckCircle2 size={14} color="#10B981" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* AUTH MODE 1: SIGN IN */}
            {authMode === 'login' && (
              <div>
                {/* Department Selection Tabs (Operations, Engineering, Safety, Executive) */}
                <div style={{ marginBottom: 14 }}>
                  <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 800, color: '#334155', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Quick Department Login:
                  </label>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, 1fr)',
                      gap: 6,
                    }}
                  >
                    {DEPARTMENTS.map((d) => {
                      const isSelected = department === d.id;
                      return (
                        <button
                          type="button"
                          key={d.id}
                          onClick={() => handleDepartmentChange(d.id)}
                          style={{
                            padding: '6px 8px',
                            borderRadius: 6,
                            border: isSelected ? '2px solid #00A896' : '1px solid #E2E8F0',
                            background: isSelected ? '#F0FDFA' : '#F8FAFC',
                            color: isSelected ? '#0F766E' : '#334155',
                            textAlign: 'left',
                            cursor: 'pointer',
                            transition: 'all 0.15s ease',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <span style={{ fontSize: '0.78rem', fontWeight: 800 }}>{d.label}</span>
                            {isSelected && <CheckCircle2 size={12} color="#00A896" />}
                          </div>
                          <div style={{ fontSize: '0.64rem', color: isSelected ? '#0D9488' : '#64748B', marginTop: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {d.role}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Login Form Fields */}
                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#334155', marginBottom: 4 }}>
                      Official Email:
                    </label>
                    <div style={{ position: 'relative' }}>
                      <Mail size={14} color="#94A3B8" style={{ position: 'absolute', left: 12, top: 11 }} />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="operator@metro.gov"
                        style={{
                          width: '100%',
                          padding: '8px 12px 8px 34px',
                          borderRadius: 6,
                          border: '1px solid #CBD5E1',
                          fontSize: '0.82rem',
                          color: '#1E293B',
                          outline: 'none',
                          backgroundColor: '#FFFFFF',
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#334155', marginBottom: 4 }}>
                      Password:
                    </label>
                    <div style={{ position: 'relative' }}>
                      <Lock size={14} color="#94A3B8" style={{ position: 'absolute', left: 12, top: 11 }} />
                      <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        style={{
                          width: '100%',
                          padding: '8px 12px 8px 34px',
                          borderRadius: 6,
                          border: '1px solid #CBD5E1',
                          fontSize: '0.82rem',
                          color: '#1E293B',
                          outline: 'none',
                          backgroundColor: '#FFFFFF',
                        }}
                      />
                    </div>
                  </div>

                  <div
                    style={{
                      padding: '6px 10px',
                      background: '#F8FAFC',
                      borderRadius: 6,
                      border: '1px solid #E2E8F0',
                      fontSize: '0.68rem',
                      color: '#64748B',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    <MapPin size={11} color="#00A896" />
                    <span>Station: <strong>{activeDept.station}</strong> ({activeDept.role})</span>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    style={{
                      width: '100%',
                      padding: '10px',
                      borderRadius: 6,
                      backgroundColor: '#0B192C',
                      backgroundImage: 'linear-gradient(135deg, #0B192C 0%, #152238 50%, #00A896 150%)',
                      color: '#FFFFFF',
                      border: 'none',
                      fontWeight: 800,
                      fontSize: '0.84rem',
                      cursor: 'pointer',
                      boxShadow: '0 4px 12px rgba(11, 25, 44, 0.35)',
                      transition: 'all 0.15s ease',
                      marginTop: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8,
                    }}
                  >
                    {loading ? (
                      'Authenticating...'
                    ) : (
                      <>
                        <span>Enter {department} Console</span>
                        <ArrowRight size={14} />
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}

            {/* AUTH MODE 2: REGISTER / CREATE NEW LOGIN */}
            {authMode === 'register' && (
              <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {/* Full Name */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#334155', marginBottom: 3 }}>
                    Full Name:
                  </label>
                  <div style={{ position: 'relative' }}>
                    <User size={14} color="#94A3B8" style={{ position: 'absolute', left: 12, top: 10 }} />
                    <input
                      type="text"
                      required
                      value={regFullName}
                      onChange={(e) => setRegFullName(e.target.value)}
                      placeholder="e.g. Rahul Varma"
                      style={{
                        width: '100%',
                        padding: '7px 12px 7px 34px',
                        borderRadius: 6,
                        border: '1px solid #CBD5E1',
                        fontSize: '0.8rem',
                        color: '#1E293B',
                        outline: 'none',
                        backgroundColor: '#FFFFFF',
                      }}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#334155', marginBottom: 3 }}>
                    Email Address:
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Mail size={14} color="#94A3B8" style={{ position: 'absolute', left: 12, top: 10 }} />
                    <input
                      type="email"
                      required
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="e.g. rahul@metro.gov or your email"
                      style={{
                        width: '100%',
                        padding: '7px 12px 7px 34px',
                        borderRadius: 6,
                        border: '1px solid #CBD5E1',
                        fontSize: '0.8rem',
                        color: '#1E293B',
                        outline: 'none',
                        backgroundColor: '#FFFFFF',
                      }}
                    />
                  </div>
                </div>

                {/* Department Selection */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#334155', marginBottom: 3 }}>
                    Department:
                  </label>
                  <select
                    value={regDepartment}
                    onChange={(e) => setRegDepartment(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '7px 10px',
                      borderRadius: 6,
                      border: '1px solid #CBD5E1',
                      fontSize: '0.8rem',
                      color: '#1E293B',
                      backgroundColor: '#FFFFFF',
                      outline: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    <option value="Operations">Operations (Station Controller / OCC)</option>
                    <option value="Engineering">Engineering (Rolling Stock & Maintenance)</option>
                    <option value="Safety & Security">Safety & Security (CMRS Compliance)</option>
                    <option value="HR & Finance">HR & Finance</option>
                    <option value="Management">Management (Executive Directorate)</option>
                  </select>
                </div>

                {/* Password */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#334155', marginBottom: 3 }}>
                    Password (min 6 characters):
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Lock size={14} color="#94A3B8" style={{ position: 'absolute', left: 12, top: 10 }} />
                    <input
                      type="password"
                      required
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="••••••••"
                      style={{
                        width: '100%',
                        padding: '7px 12px 7px 34px',
                        borderRadius: 6,
                        border: '1px solid #CBD5E1',
                        fontSize: '0.8rem',
                        color: '#1E293B',
                        outline: 'none',
                        backgroundColor: '#FFFFFF',
                      }}
                    />
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#334155', marginBottom: 3 }}>
                    Confirm Password:
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Lock size={14} color="#94A3B8" style={{ position: 'absolute', left: 12, top: 10 }} />
                    <input
                      type="password"
                      required
                      value={regConfirmPassword}
                      onChange={(e) => setRegConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      style={{
                        width: '100%',
                        padding: '7px 12px 7px 34px',
                        borderRadius: 6,
                        border: '1px solid #CBD5E1',
                        fontSize: '0.8rem',
                        color: '#1E293B',
                        outline: 'none',
                        backgroundColor: '#FFFFFF',
                      }}
                    />
                  </div>
                </div>

                {/* Submit Register Button */}
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: 6,
                    backgroundColor: '#00A896',
                    backgroundImage: 'linear-gradient(135deg, #00A896 0%, #0D9488 100%)',
                    color: '#FFFFFF',
                    border: 'none',
                    fontWeight: 800,
                    fontSize: '0.84rem',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(0, 168, 150, 0.35)',
                    transition: 'all 0.15s ease',
                    marginTop: 4,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                  }}
                >
                  {loading ? (
                    'Creating Account...'
                  ) : (
                    <>
                      <span>Create Account & Sign In</span>
                      <ArrowRight size={14} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Bottom Switcher Link & Disclaimer */}
          <div style={{ marginTop: 14, paddingTop: 10, borderTop: '1px solid #F1F5F9', textAlign: 'center' }}>
            {authMode === 'login' ? (
              <p style={{ fontSize: '0.72rem', color: '#64748B', margin: '0 0 6px 0' }}>
                Need a new or custom login account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('register');
                    setError('');
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#00A896',
                    fontWeight: 700,
                    cursor: 'pointer',
                    padding: 0,
                    textDecoration: 'underline',
                  }}
                >
                  Create New Login
                </button>
              </p>
            ) : (
              <p style={{ fontSize: '0.72rem', color: '#64748B', margin: '0 0 6px 0' }}>
                Already have an official login?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('login');
                    setError('');
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#00A896',
                    fontWeight: 700,
                    cursor: 'pointer',
                    padding: 0,
                    textDecoration: 'underline',
                  }}
                >
                  Sign In with existing account
                </button>
              </p>
            )}

            <p style={{ fontSize: '0.64rem', color: '#94A3B8', margin: 0, lineHeight: 1.4 }}>
              MetroAI is an intelligent operations and document management platform configured for Kochi Metro Rail Limited (KMRL) operational guidelines. Not officially endorsed unless authorized.
            </p>
          </div>
        </div>
      </div>

      {/* Realistic Station Themed Footnote */}
      <div style={{ width: '100%', maxWidth: 1040, marginTop: 12, textAlign: 'center' }}>
        <p style={{ color: '#94A3B8', fontSize: '0.74rem', margin: 0 }}>
          Kochi Metro Rail Limited • Muttom Depot & JLN Stadium OCC • Aluva to Thripunithura Corridor
        </p>
      </div>
    </div>
  );
}
