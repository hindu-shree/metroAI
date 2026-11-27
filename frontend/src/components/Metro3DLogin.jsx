import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { api } from '../api';
import {
  Train,
  Shield,
  KeyRound,
  Mail,
  User,
  Building,
  ArrowRight,
  Lock,
  CheckCircle2,
  AlertCircle,
  Activity,
  Layers,
} from 'lucide-react';

export default function Metro3DLogin({ onLoginSuccess }) {
  const mountRef = useRef(null);
  const [isRegister, setIsRegister] = useState(false);
  const [isForgot, setIsForgot] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Form states
  const [email, setEmail] = useState('operator@metro.gov');
  const [password, setPassword] = useState('metro123');
  const [fullName, setFullName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [department, setDepartment] = useState('Operations');

  const handleDemoSelect = (roleEmail, dept) => {
    setEmail(roleEmail);
    setPassword('metro123');
    setDepartment(dept);
    setError('');
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. SCENE SETUP
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060b18);
    scene.fog = new THREE.FogExp2(0x060b18, 0.016);

    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(13, 5, 22);
    camera.lookAt(0, 2.6, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // 2. CINEMATIC LIGHTING
    const ambientLight = new THREE.AmbientLight(0x16223f, 2.0);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xb7a5f5, 1.4);
    dirLight.position.set(8, 18, 8);
    dirLight.castShadow = true;
    scene.add(dirLight);

    // Station ceiling lamps
    for (let z = -36; z <= 36; z += 14) {
      const pLight = new THREE.PointLight(0xffecd1, 1.1, 20);
      pLight.position.set(7.5, 8.5, z);
      scene.add(pLight);

      const lampGeo = new THREE.BoxGeometry(0.8, 0.15, 3.5);
      const lampMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const lamp = new THREE.Mesh(lampGeo, lampMat);
      lamp.position.set(7.5, 9.2, z);
      scene.add(lamp);
    }

    // 3. STATION ARCHITECTURE
    // Concrete Platform
    const platformGeo = new THREE.BoxGeometry(14, 2, 100);
    const platformMat = new THREE.MeshStandardMaterial({
      color: 0x14203d,
      roughness: 0.65,
      metalness: 0.2,
    });
    const platform = new THREE.Mesh(platformGeo, platformMat);
    platform.position.set(12.5, 0, 0);
    platform.receiveShadow = true;
    scene.add(platform);

    // Yellow Tactile Safety Line
    const tactileGeo = new THREE.BoxGeometry(0.5, 0.04, 100);
    const tactileMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.35,
      emissive: 0xd97706,
      emissiveIntensity: 0.25,
    });
    const tactile = new THREE.Mesh(tactileGeo, tactileMat);
    tactile.position.set(5.7, 1.02, 0);
    scene.add(tactile);

    // Pillars with Teal Neon Accents
    for (let z = -32; z <= 32; z += 16) {
      const colGeo = new THREE.CylinderGeometry(0.35, 0.35, 9, 16);
      const colMat = new THREE.MeshStandardMaterial({ color: 0x1b2c52, metalness: 0.5, roughness: 0.3 });
      const col = new THREE.Mesh(colGeo, colMat);
      col.position.set(11, 5.5, z);
      scene.add(col);

      const neonGeo = new THREE.BoxGeometry(0.06, 8.5, 0.06);
      const neonMat = new THREE.MeshBasicMaterial({ color: 0x27c6b5 });
      const neon = new THREE.Mesh(neonGeo, neonMat);
      neon.position.set(10.6, 5.5, z);
      scene.add(neon);
    }

    // 4. RAILWAY TRACK SYSTEM
    const groundGeo = new THREE.PlaneGeometry(26, 120);
    const groundMat = new THREE.MeshStandardMaterial({ color: 0x070c18, roughness: 0.95 });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(-2, -0.05, 0);
    ground.receiveShadow = true;
    scene.add(ground);

    const railMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.95,
      roughness: 0.15,
    });
    const railGeo = new THREE.BoxGeometry(0.16, 0.25, 100);
    const rail1 = new THREE.Mesh(railGeo, railMat);
    rail1.position.set(-1.8, 0.12, 0);
    scene.add(rail1);

    const rail2 = new THREE.Mesh(railGeo, railMat);
    rail2.position.set(1.8, 0.12, 0);
    scene.add(rail2);

    // 750V DC Power Rail
    const thirdRailGeo = new THREE.BoxGeometry(0.22, 0.35, 100);
    const thirdRailMat = new THREE.MeshStandardMaterial({
      color: 0x27c6b5,
      metalness: 0.8,
      emissive: 0x10655d,
      emissiveIntensity: 0.4,
    });
    const thirdRail = new THREE.Mesh(thirdRailGeo, thirdRailMat);
    thirdRail.position.set(3.2, 0.25, 0);
    scene.add(thirdRail);

    // Sleepers
    const tieGeo = new THREE.BoxGeometry(4.4, 0.15, 0.45);
    const tieMat = new THREE.MeshStandardMaterial({ color: 0x151c2c, roughness: 0.85 });
    for (let z = -48; z <= 48; z += 1.4) {
      const tie = new THREE.Mesh(tieGeo, tieMat);
      tie.position.set(0, 0.02, z);
      tie.receiveShadow = true;
      scene.add(tie);
    }

    // 5. 3D STREAMLINED METRO TRAIN
    const trainGroup = new THREE.Group();

    // Body
    const bodyGeo = new THREE.BoxGeometry(3.5, 3.1, 26);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x0a1128,
      metalness: 0.55,
      roughness: 0.2,
    });
    const carBody = new THREE.Mesh(bodyGeo, bodyMat);
    carBody.position.set(0, 2.2, 0);
    carBody.castShadow = true;
    trainGroup.add(carBody);

    // Aerodynamic Nose
    const noseGeo = new THREE.ConeGeometry(2.1, 4.2, 4);
    const noseMat = new THREE.MeshStandardMaterial({
      color: 0x0a1128,
      metalness: 0.6,
      roughness: 0.2,
    });
    const nose = new THREE.Mesh(noseGeo, noseMat);
    nose.rotation.x = Math.PI / 2;
    nose.rotation.y = Math.PI / 4;
    nose.scale.set(1.15, 1, 0.78);
    nose.position.set(0, 2.1, 14.5);
    trainGroup.add(nose);

    // Cockpit Windshield
    const windshieldGeo = new THREE.BoxGeometry(2.3, 1.1, 0.7);
    const windshieldMat = new THREE.MeshStandardMaterial({
      color: 0x162c4a,
      metalness: 0.9,
      roughness: 0.1,
      transparent: true,
      opacity: 0.85,
    });
    const windshield = new THREE.Mesh(windshieldGeo, windshieldMat);
    windshield.position.set(0, 2.6, 14.6);
    windshield.rotation.x = -0.2;
    trainGroup.add(windshield);

    // Teal Racing Stripe
    const stripeGeo = new THREE.BoxGeometry(3.56, 0.3, 27);
    const stripeMat = new THREE.MeshStandardMaterial({
      color: 0x27c6b5,
      emissive: 0x27c6b5,
      emissiveIntensity: 0.6,
    });
    const stripe = new THREE.Mesh(stripeGeo, stripeMat);
    stripe.position.set(0, 1.7, 1);
    trainGroup.add(stripe);

    // Glowing Windows
    const winGeo = new THREE.BoxGeometry(3.55, 0.85, 2.1);
    const winMat = new THREE.MeshStandardMaterial({
      color: 0xfff6dd,
      emissive: 0xffe699,
      emissiveIntensity: 0.85,
      roughness: 0.2,
    });
    for (let z = -9; z <= 9; z += 3.8) {
      const winMesh = new THREE.Mesh(winGeo, winMat);
      winMesh.position.set(0, 2.5, z);
      trainGroup.add(winMesh);
    }

    // Headlights
    const lightGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.15, 16);
    const lightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const headL = new THREE.Mesh(lightGeo, lightMat);
    headL.rotation.x = Math.PI / 2;
    headL.position.set(-1.05, 1.35, 15.5);
    trainGroup.add(headL);

    const headR = headL.clone();
    headR.position.x = 1.05;
    trainGroup.add(headR);

    // Volumetric Spotlights
    const spotL = new THREE.SpotLight(0xffffff, 4.5, 40, Math.PI / 7, 0.5, 1);
    spotL.position.set(-1.05, 1.35, 15.5);
    spotL.target.position.set(-1.05, 0, 36);
    trainGroup.add(spotL);
    trainGroup.add(spotL.target);

    const spotR = new THREE.SpotLight(0xffffff, 4.5, 40, Math.PI / 7, 0.5, 1);
    spotR.position.set(1.05, 1.35, 15.5);
    spotR.target.position.set(1.05, 0, 36);
    trainGroup.add(spotR);
    trainGroup.add(spotR.target);

    trainGroup.position.set(0, 0, -10);
    scene.add(trainGroup);

    // Mouse parallax
    let mouseX = 0;
    let mouseY = 0;
    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    window.addEventListener('mousemove', onMouseMove);

    // Animation Loop
    let clock = new THREE.Clock();
    let animId;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Smooth train docking glide
      const targetZ = Math.sin(elapsed * 0.3) * 7 - 1;
      trainGroup.position.z += (targetZ - trainGroup.position.z) * 0.04;

      // Subtle suspension micro-bounce
      trainGroup.position.y = Math.sin(elapsed * 1.6) * 0.025;
      trainGroup.rotation.z = Math.sin(elapsed * 0.9) * 0.0025;

      // Parallax camera
      camera.position.x += (13 + mouseX * 2 - camera.position.x) * 0.05;
      camera.position.y += (5 + mouseY * 1.2 - camera.position.y) * 0.05;
      camera.lookAt(trainGroup.position.x * 0.3, 2.4, trainGroup.position.z * 0.4);

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);

    try {
      if (isForgot) {
        const res = await api.forgotPassword(email);
        setSuccessMsg(res.message);
        setLoading(false);
        return;
      }

      if (isRegister) {
        if (password !== confirmPassword) {
          throw new Error('Passwords do not match');
        }
        const res = await api.register({
          full_name: fullName,
          email,
          password,
          confirm_password: confirmPassword,
          department,
        });
        setSuccessMsg('Account created successfully!');
        setTimeout(() => {
          onLoginSuccess(res.user);
        }, 500);
      } else {
        const res = await api.login(email, password);
        onLoginSuccess(res.user);
      }
    } catch (err) {
      setError(err.message || 'Operation failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        width: '100vw',
        height: '100vh',
        background: '#060B18',
        overflow: 'hidden',
      }}
    >
      {/* LEFT 60%: 3D CINEMATIC METRO SCENE */}
      <div
        style={{
          flex: '1.25',
          height: '100%',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Three.js Canvas Container */}
        <div ref={mountRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />

        {/* Ambient Top Left Logo */}
        <div style={{ position: 'relative', zIndex: 10, padding: '32px 40px', display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: 'linear-gradient(135deg, #27C6B5 0%, #101C35 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 20px rgba(39, 198, 181, 0.45)',
            }}
          >
            <Train size={24} color="#FFFFFF" />
          </div>
          <div>
            <div style={{ color: '#FFFFFF', fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: 8 }}>
              MetroAI
              <span style={{ fontSize: '0.65rem', background: 'rgba(39, 198, 181, 0.18)', color: '#27C6B5', padding: '2px 8px', borderRadius: 999, border: '1px solid rgba(39,198,181,0.4)', fontWeight: 700 }}>
                ENTERPRISE
              </span>
            </div>
            <div style={{ color: '#94A3B8', fontSize: '0.76rem' }}>Document Summarization & Operational Knowledge Platform</div>
          </div>
        </div>

        {/* Ambient Bottom Overlay: SCADA Live Telemetry Status */}
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            padding: '24px 40px',
            background: 'linear-gradient(to top, rgba(6, 11, 24, 0.85) 0%, transparent 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="pulse-dot" />
            <span style={{ color: '#CBD5E1', fontSize: '0.78rem', fontWeight: 600 }}>
              STATION 4 • CENTRAL JUNCTION • 750V DC THIRD RAIL ACTIVE
            </span>
          </div>

          <div style={{ display: 'flex', gap: 16, fontSize: '0.74rem', color: '#64748B' }}>
            <span>CBTC GoA2 Nominal</span>
            <span>Headway: 180s</span>
          </div>
        </div>
      </div>

      {/* RIGHT 40%: ELEGANT AUTH PANEL */}
      <div
        style={{
          flex: '0.85',
          maxWidth: 520,
          minWidth: 420,
          height: '100%',
          backgroundColor: '#0A1128',
          borderLeft: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '-10px 0 40px rgba(0, 0, 0, 0.5)',
          padding: '44px 40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          overflowY: 'auto',
          zIndex: 20,
          color: '#FFFFFF',
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#27C6B5', fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>
            <Shield size={14} /> Official Station Portal
          </div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.25, margin: '0 0 6px 0' }}>
            {isRegister ? 'Operator Registration' : 'Station Controller Login'}
          </h1>
          <p style={{ color: '#94A3B8', fontSize: '0.84rem', margin: 0 }}>
            Access verified operational manuals, AI summaries, and memory archives.
          </p>
        </div>

        {/* Demo Fast Login Switcher */}
        {!isForgot && !isRegister && (
          <div style={{ marginBottom: 22, padding: '12px 14px', borderRadius: 10, background: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 700, marginBottom: 8, textTransform: 'uppercase' }}>
              One-Click Demo Department Login:
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {[
                { label: 'Operations', email: 'operator@metro.gov' },
                { label: 'Engineering', email: 'engineer@metro.gov' },
                { label: 'Safety', email: 'safety@metro.gov' },
                { label: 'Executive', email: 'director@metro.gov' },
              ].map((role) => (
                <button
                  key={role.label}
                  type="button"
                  onClick={() => handleDemoSelect(role.email, role.label)}
                  style={{
                    fontSize: '0.72rem',
                    background: email === role.email ? '#27C6B5' : 'rgba(255, 255, 255, 0.07)',
                    color: email === role.email ? '#0A1128' : '#CBD5E1',
                    border: 'none',
                    padding: '4px 11px',
                    borderRadius: 6,
                    cursor: 'pointer',
                    fontWeight: 700,
                    transition: 'all 0.15s ease',
                  }}
                >
                  {role.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Error / Success Banners */}
        {error && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 8, background: 'rgba(239, 68, 68, 0.18)', border: '1px solid rgba(239, 68, 68, 0.35)', color: '#FCA5A5', fontSize: '0.8rem', marginBottom: 16 }}>
            <AlertCircle size={15} /> {error}
          </div>
        )}
        {successMsg && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 8, background: 'rgba(16, 185, 129, 0.18)', border: '1px solid rgba(16, 185, 129, 0.35)', color: '#6EE7B7', fontSize: '0.8rem', marginBottom: 16 }}>
            <CheckCircle2 size={15} /> {successMsg}
          </div>
        )}

        {/* Auth Form */}
        <form onSubmit={handleSubmit}>
          {isRegister && (
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: 'block', fontSize: '0.76rem', color: '#94A3B8', marginBottom: 6, fontWeight: 600 }}>
                Full Name
              </label>
              <div style={{ position: 'relative' }}>
                <User size={16} color="#94A3B8" style={{ position: 'absolute', left: 12, top: 12 }} />
                <input
                  type="text"
                  required
                  placeholder="e.g. Vikram Menon"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px 10px 38px', borderRadius: 8, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: '#FFFFFF', fontSize: '0.86rem', outline: 'none' }}
                />
              </div>
            </div>
          )}

          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: '0.76rem', color: '#94A3B8', marginBottom: 6, fontWeight: 600 }}>
              Metro Enterprise Email
            </label>
            <div style={{ position: 'relative' }}>
              <Mail size={16} color="#94A3B8" style={{ position: 'absolute', left: 12, top: 12 }} />
              <input
                type="email"
                required
                placeholder="name@metro.gov"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ width: '100%', padding: '10px 12px 10px 38px', borderRadius: 8, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: '#FFFFFF', fontSize: '0.86rem', outline: 'none' }}
              />
            </div>
          </div>

          {!isForgot && (
            <div style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <label style={{ fontSize: '0.76rem', color: '#94A3B8', fontWeight: 600 }}>Password</label>
                {!isRegister && (
                  <button
                    type="button"
                    onClick={() => { setIsForgot(true); setError(''); }}
                    style={{ background: 'none', border: 'none', color: '#27C6B5', fontSize: '0.74rem', cursor: 'pointer', padding: 0 }}
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div style={{ position: 'relative' }}>
                <Lock size={16} color="#94A3B8" style={{ position: 'absolute', left: 12, top: 12 }} />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px 10px 38px', borderRadius: 8, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: '#FFFFFF', fontSize: '0.86rem', outline: 'none' }}
                />
              </div>
            </div>
          )}

          {isRegister && (
            <>
              <div style={{ marginBottom: 14 }}>
                <label style={{ display: 'block', fontSize: '0.76rem', color: '#94A3B8', marginBottom: 6, fontWeight: 600 }}>
                  Confirm Password
                </label>
                <div style={{ position: 'relative' }}>
                  <KeyRound size={16} color="#94A3B8" style={{ position: 'absolute', left: 12, top: 12 }} />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    style={{ width: '100%', padding: '10px 12px 10px 38px', borderRadius: 8, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: '#FFFFFF', fontSize: '0.86rem', outline: 'none' }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: 18 }}>
                <label style={{ display: 'block', fontSize: '0.76rem', color: '#94A3B8', marginBottom: 6, fontWeight: 600 }}>
                  Department Selection
                </label>
                <div style={{ position: 'relative' }}>
                  <Building size={16} color="#94A3B8" style={{ position: 'absolute', left: 12, top: 12 }} />
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    style={{ width: '100%', padding: '10px 12px 10px 38px', borderRadius: 8, background: '#101C35', border: '1px solid rgba(255,255,255,0.15)', color: '#FFFFFF', fontSize: '0.86rem', outline: 'none' }}
                  >
                    <option value="Operations">Operations</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Safety & Security">Safety & Security</option>
                    <option value="HR & Finance">HR & Finance</option>
                    <option value="Management">Management</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: 8,
              background: 'linear-gradient(135deg, #27C6B5 0%, #1FB2A2 100%)',
              color: '#0A1128',
              fontWeight: 800,
              fontSize: '0.9rem',
              border: 'none',
              cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              boxShadow: '0 4px 16px rgba(39, 198, 181, 0.4)',
              transition: 'all 0.2s ease',
              marginTop: 18,
            }}
          >
            {loading ? (
              <span>Authenticating...</span>
            ) : isForgot ? (
              <span>Dispatch Recovery Link</span>
            ) : isRegister ? (
              <>
                <span>Create Metro Account</span>
                <ArrowRight size={17} />
              </>
            ) : (
              <>
                <span>Sign In to Station Console</span>
                <ArrowRight size={17} />
              </>
            )}
          </button>
        </form>

        {/* Toggle Register / Login */}
        <div style={{ marginTop: 24, textAlign: 'center', fontSize: '0.8rem', color: '#94A3B8' }}>
          {isForgot ? (
            <button
              type="button"
              onClick={() => { setIsForgot(false); setError(''); }}
              style={{ background: 'none', border: 'none', color: '#27C6B5', cursor: 'pointer', fontWeight: 700 }}
            >
              ← Back to Sign In
            </button>
          ) : isRegister ? (
            <span>
              Already registered?{' '}
              <button
                type="button"
                onClick={() => { setIsRegister(false); setError(''); }}
                style={{ background: 'none', border: 'none', color: '#27C6B5', cursor: 'pointer', fontWeight: 700 }}
              >
                Sign In
              </button>
            </span>
          ) : (
            <span>
              New personnel?{' '}
              <button
                type="button"
                onClick={() => { setIsRegister(true); setError(''); }}
                style={{ background: 'none', border: 'none', color: '#27C6B5', cursor: 'pointer', fontWeight: 700 }}
              >
                Create Account
              </button>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
