'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiEye, FiEyeOff, FiAlertCircle } from 'react-icons/fi';
import { seedIfNeeded } from '@/lib/rbacSeed';
import { login, getLoggedInUser } from '@/lib/rbac';

interface Props {
  onLogin?: () => void;
  onGoToRegister: () => void;
}

export default function LoginSection({ onLogin, onGoToRegister }: Props) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Init seed data only
  useEffect(() => {
    seedIfNeeded();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setTimeout(() => {
      const user = login(email.trim(), password);
      if (user) {
        if (user.role === 'admin') {
          router.push('/admin/dashboard');
        } else {
          onLogin?.();
        }
      } else {
        setError('Invalid credentials or account is inactive.');
        setLoading(false);
      }
    }, 900);
  };

  return (
    <div className="login-bg">
      {/* Decorative orbs */}
      <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '560px', height: '560px', background: 'radial-gradient(circle,rgba(201,168,76,0.09) 0%,transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-8%', left: '-4%', width: '400px', height: '400px', background: 'radial-gradient(circle,rgba(26,51,88,0.6) 0%,transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

      <motion.div
        className="login-card"
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '8px' }}>
            <img
              src="/Logo_1-transparent.png"
              alt="Surya Homes logo"
              width={160}
              height={160}
              style={{
                display: 'block',
                objectFit: 'contain',
                filter: 'brightness(0) invert(1) drop-shadow(0 2px 8px rgba(201,168,76,0.4))',
              }}
            />
          </div>
          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '13px', marginTop: '4px', fontFamily: "'Poppins',sans-serif" }}>
            Sign in to explore 500+ verified listings
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', color: 'rgba(255,255,255,0.65)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.06em', marginBottom: '8px', textTransform: 'uppercase', fontFamily: "'Poppins',sans-serif" }}>
              Email Address
            </label>
            <div style={{ position: 'relative' }}>
              <FiMail style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(201,168,76,0.7)' }} size={16} />
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                className="input-spa" style={{ paddingLeft: '44px' }} placeholder="Enter your email" />
            </div>
          </div>

          {/* Password */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', color: 'rgba(255,255,255,0.65)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.06em', marginBottom: '8px', textTransform: 'uppercase', fontFamily: "'Poppins',sans-serif" }}>
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <FiLock style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(201,168,76,0.7)' }} size={16} />
              <input type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required
                className="input-spa" style={{ paddingLeft: '44px', paddingRight: '44px' }} placeholder="••••••••" />
              <button type="button" onClick={() => setShowPw(!showPw)}
                style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', display: 'flex' }}>
                {showPw ? <FiEyeOff size={16} /> : <FiEye size={16} />}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 14px', background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '8px', marginBottom: '16px', color: '#fc8181', fontSize: '13px', fontFamily: "'Poppins',sans-serif" }}>
              <FiAlertCircle size={14} /> {error}
            </motion.div>
          )}

          {/* Submit */}
          <button type="submit" disabled={loading} className="btn-primary"
            style={{ width: '100%', justifyContent: 'center', fontSize: '15px', padding: '15px', opacity: loading ? 0.7 : 1, pointerEvents: loading ? 'none' : 'auto', borderRadius: '12px' }}>
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                  style={{ animation: 'spin 1s linear infinite' }}>
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                </svg>
                Signing in...
              </span>
            ) : 'Sign In →'}
          </button>
        </form>

        {/* Register Link */}
        <div style={{ marginTop: '20px', textAlign: 'center', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', fontFamily: "'Poppins',sans-serif" }}>
            Don&apos;t have an account?{' '}
          </span>
          <button onClick={onGoToRegister}
            style={{ color: '#C9A84C', fontSize: '13px', fontWeight: 700, background: 'transparent', border: 'none', cursor: 'pointer', fontFamily: "'Poppins',sans-serif", textDecoration: 'underline', textUnderlineOffset: '3px' }}>
            Create Account
          </button>
        </div>
      </motion.div>

      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
