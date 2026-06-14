'use client';
import { useEffect, useState } from 'react';
import { getSettings, saveSettings, getLoggedInUser, upsertUser, setSession, SiteSettings } from '@/lib/rbac';

function Toast({ msg, type, onDone }: { msg: string; type: 'success' | 'error'; onDone: () => void }) {
  useEffect(() => { const t = setTimeout(onDone, 3000); return () => clearTimeout(t); }, [onDone]);
  return <div style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 9999, padding: '14px 22px', borderRadius: 12, background: type === 'success' ? '#0f7b4a' : '#c0392b', color: 'white', fontFamily: "'Poppins',sans-serif", fontSize: 14, fontWeight: 600, boxShadow: '0 8px 32px rgba(0,0,0,0.25)' }}>{type === 'success' ? '✅' : '❌'} {msg}</div>;
}

function Field({ label, value, onChange, type = 'text', placeholder = '' }: { label: string; value: string; onChange: (v: string) => void; type?: string; placeholder?: string }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <label style={{ display: 'block', fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#4A5568', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>{label}</label>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{ width: '100%', padding: '12px 16px', border: '1.5px solid #E2E6F0', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontSize: 14, outline: 'none', color: '#0A1628', boxSizing: 'border-box', background: 'white' }}
        onFocus={e => e.currentTarget.style.borderColor = '#C9A84C'}
        onBlur={e => e.currentTarget.style.borderColor = '#E2E6F0'} />
    </div>
  );
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings>({ companyName: '', phone: '', email: '', whatsapp: '', heroHeadline: '', heroSubheadline: '', heroCTA: '' });
  const [pwForm, setPwForm] = useState({ current: '', newPw: '', confirm: '' });
  const [savingSettings, setSavingSettings] = useState(false);
  const [savingPw, setSavingPw] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => { setSettings(getSettings()); }, []);

  const set = (k: keyof SiteSettings) => (v: string) => setSettings(s => ({ ...s, [k]: v }));

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setTimeout(() => {
      saveSettings(settings);
      setSavingSettings(false);
      setToast({ msg: 'Site settings saved!', type: 'success' });
    }, 600);
  };

  const handleChangePw = (e: React.FormEvent) => {
    e.preventDefault();
    const user = getLoggedInUser();
    if (!user) return;
    if (pwForm.current !== user.password) { setToast({ msg: 'Current password is incorrect', type: 'error' }); return; }
    if (pwForm.newPw.length < 6) { setToast({ msg: 'New password must be at least 6 characters', type: 'error' }); return; }
    if (pwForm.newPw !== pwForm.confirm) { setToast({ msg: 'Passwords do not match', type: 'error' }); return; }
    setSavingPw(true);
    setTimeout(() => {
      const updated = { ...user, password: pwForm.newPw };
      upsertUser(updated);
      setSession(updated);
      setPwForm({ current: '', newPw: '', confirm: '' });
      setSavingPw(false);
      setToast({ msg: 'Admin password updated!', type: 'success' });
    }, 600);
  };

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#C9A84C', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Configuration</div>
        <h1 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 28, fontWeight: 800, color: '#0A1628', margin: 0 }}>Admin Settings ⚙️</h1>
        <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: '#8A97B0', marginTop: 6 }}>Site-wide configuration saved to localStorage and reflected across the entire site</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: 24 }}>
        {/* Company Info */}
        <div style={{ background: 'white', borderRadius: 20, padding: 28, boxShadow: '0 4px 24px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0' }}>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 16, fontWeight: 700, color: '#0A1628', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>🏢 Company Information</h2>
          <form onSubmit={handleSaveSettings}>
            <Field label="Company Name" value={settings.companyName} onChange={set('companyName')} placeholder="Surya Homes" />
            <Field label="Phone Number" value={settings.phone} onChange={set('phone')} placeholder="+91 98765 43210" />
            <Field label="Email Address" value={settings.email} onChange={set('email')} type="email" placeholder="info@suryahomes.in" />
            <Field label="WhatsApp Number" value={settings.whatsapp} onChange={set('whatsapp')} placeholder="+91 98765 43210" />
            <button type="submit" disabled={savingSettings} style={{ width: '100%', padding: '13px', background: 'linear-gradient(135deg,#A8872E,#C9A84C)', border: 'none', borderRadius: 12, fontFamily: "'Poppins',sans-serif", fontSize: 14, fontWeight: 700, color: '#0A1628', cursor: 'pointer', opacity: savingSettings ? 0.7 : 1 }}>
              {savingSettings ? 'Saving...' : 'Save Company Info →'}
            </button>
          </form>
        </div>

        {/* Change Password */}
        <div style={{ background: 'white', borderRadius: 20, padding: 28, boxShadow: '0 4px 24px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0' }}>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 16, fontWeight: 700, color: '#0A1628', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>🔒 Change Admin Password</h2>
          <form onSubmit={handleChangePw}>
            <Field label="Current Password" value={pwForm.current} onChange={v => setPwForm(f => ({ ...f, current: v }))} type="password" placeholder="••••••••" />
            <Field label="New Password" value={pwForm.newPw} onChange={v => setPwForm(f => ({ ...f, newPw: v }))} type="password" placeholder="Min. 6 characters" />
            <Field label="Confirm New Password" value={pwForm.confirm} onChange={v => setPwForm(f => ({ ...f, confirm: v }))} type="password" placeholder="Repeat new password" />
            <button type="submit" disabled={savingPw} style={{ width: '100%', padding: '13px', background: '#0A1628', border: 'none', borderRadius: 12, fontFamily: "'Poppins',sans-serif", fontSize: 14, fontWeight: 700, color: 'white', cursor: 'pointer', opacity: savingPw ? 0.7 : 1, marginTop: 4 }}>
              {savingPw ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>

        {/* Data Management */}
        <div style={{ background: 'white', borderRadius: 20, padding: 28, boxShadow: '0 4px 24px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0' }}>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 16, fontWeight: 700, color: '#0A1628', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>🗄️ Data Management</h2>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: '#8A97B0', marginBottom: 20 }}>Manage localStorage data — use with caution</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <button onClick={() => {
              if (!confirm('Reset all seed data? This will restore demo properties and users.')) return;
              localStorage.removeItem('suryaHomes_initialized');
              window.location.reload();
            }} style={{ padding: '13px 20px', background: 'rgba(245,158,11,0.08)', border: '1.5px solid rgba(245,158,11,0.3)', borderRadius: 12, fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 700, color: '#f59e0b', cursor: 'pointer', textAlign: 'left' }}>
              🔄 Reset & Re-seed Demo Data
            </button>
            <button onClick={() => {
              if (!confirm('Clear ALL data from localStorage? This cannot be undone.')) return;
              Object.keys(localStorage).filter(k => k.startsWith('sh_') || k.startsWith('surya')).forEach(k => localStorage.removeItem(k));
              setToast({ msg: 'All data cleared. Reload to re-seed.', type: 'error' });
            }} style={{ padding: '13px 20px', background: 'rgba(239,68,68,0.08)', border: '1.5px solid rgba(239,68,68,0.3)', borderRadius: 12, fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 700, color: '#ef4444', cursor: 'pointer', textAlign: 'left' }}>
              🗑️ Clear All Data
            </button>
          </div>
        </div>

        {/* System Info */}
        <div style={{ background: 'linear-gradient(145deg,#0A1628,#0F2040)', borderRadius: 20, padding: 28, boxShadow: '0 4px 24px rgba(10,22,40,0.2)' }}>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 16, fontWeight: 700, color: 'white', marginBottom: 20 }}>ℹ️ System Information</h2>
          {[
            { label: 'Platform', value: 'Next.js (Netlify-ready)' },
            { label: 'Storage', value: 'localStorage (Client-side)' },
            { label: 'Auth', value: 'Role-Based (Admin / User)' },
            { label: 'Version', value: 'Surya Homes v2.0 RBAC' },
          ].map(item => (
            <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14, paddingBottom: 14, borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
              <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>{item.label}</span>
              <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600, color: '#C9A84C' }}>{item.value}</span>
            </div>
          ))}
          <div style={{ marginTop: 16, padding: '12px 16px', background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 10 }}>
            <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, color: 'rgba(201,168,76,0.85)', lineHeight: 1.7, margin: 0 }}>
              All data is stored in the browser&apos;s localStorage. For production, integrate with a real backend database.
            </p>
          </div>
        </div>
      </div>
      {toast && <Toast msg={toast.msg} type={toast.type} onDone={() => setToast(null)} />}
    </div>
  );
}
