'use client';
import { useEffect, useState } from 'react';
import { getLoggedInUser, upsertUser, clearSession, setSession, RBACUser } from '@/lib/rbac';
import { useRouter } from 'next/navigation';

function Toast({ msg, type, onDone }: { msg: string; type: 'success' | 'error'; onDone: () => void }) {
  useEffect(() => { const t = setTimeout(onDone, 3000); return () => clearTimeout(t); }, [onDone]);
  return <div style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 9999, padding: '14px 22px', borderRadius: 12, background: type === 'success' ? '#0f7b4a' : '#c0392b', color: 'white', fontFamily: "'Poppins',sans-serif", fontSize: 14, fontWeight: 600, boxShadow: '0 8px 32px rgba(0,0,0,0.25)' }}>{type === 'success' ? '✅' : '❌'} {msg}</div>;
}

function Field({ label, value, onChange, type = 'text', placeholder = '' }: { label: string; value: string; onChange: (v: string) => void; type?: string; placeholder?: string }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <label style={{ display: 'block', fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#4A5568', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>{label}</label>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{ width: '100%', padding: '12px 16px', border: '1.5px solid #E2E6F0', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontSize: 14, outline: 'none', color: '#0A1628', boxSizing: 'border-box', background: 'white' }}
        onFocus={e => e.currentTarget.style.borderColor = '#C9A84C'}
        onBlur={e => e.currentTarget.style.borderColor = '#E2E6F0'} />
    </div>
  );
}

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<RBACUser | null>(null);
  const [form, setForm] = useState({ name: '', phone: '', profilePhoto: '' });
  const [pwForm, setPwForm] = useState({ current: '', newPw: '', confirm: '' });
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPw, setSavingPw] = useState(false);

  useEffect(() => {
    const u = getLoggedInUser();
    if (!u) { router.push('/'); return; }
    setUser(u);
    setForm({ name: u.name, phone: u.phone, profilePhoto: u.profilePhoto || '' });
  }, [router]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!form.name.trim()) { setToast({ msg: 'Name cannot be empty', type: 'error' }); return; }
    setSavingProfile(true);
    setTimeout(() => {
      const updated = { ...user, name: form.name.trim(), phone: form.phone.trim(), profilePhoto: form.profilePhoto.trim() };
      upsertUser(updated);
      setSession(updated);
      setUser(updated);
      setSavingProfile(false);
      setToast({ msg: 'Profile updated successfully!', type: 'success' });
    }, 700);
  };

  const handleChangePw = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (pwForm.current !== user.password) { setToast({ msg: 'Current password is incorrect', type: 'error' }); return; }
    if (pwForm.newPw.length < 6) { setToast({ msg: 'Password must be at least 6 characters', type: 'error' }); return; }
    if (pwForm.newPw !== pwForm.confirm) { setToast({ msg: 'New passwords do not match', type: 'error' }); return; }
    setSavingPw(true);
    setTimeout(() => {
      const updated = { ...user, password: pwForm.newPw };
      upsertUser(updated);
      setSession(updated);
      setUser(updated);
      setPwForm({ current: '', newPw: '', confirm: '' });
      setSavingPw(false);
      setToast({ msg: 'Password changed successfully!', type: 'success' });
    }, 700);
  };

  if (!user) return null;

  const initials = user.name?.charAt(0).toUpperCase();

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#C9A84C', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Account</div>
        <h1 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 28, fontWeight: 800, color: '#0A1628', margin: 0 }}>My Profile 👤</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: 24 }}>
        {/* Profile Card */}
        <div style={{ background: 'white', borderRadius: 20, padding: 28, boxShadow: '0 4px 24px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0' }}>
          {/* Avatar */}
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            {form.profilePhoto ? (
              <img src={form.profilePhoto} alt="avatar" style={{ width: 88, height: 88, borderRadius: '50%', objectFit: 'cover', border: '3px solid #C9A84C' }} />
            ) : (
              <div style={{ width: 88, height: 88, borderRadius: '50%', background: 'linear-gradient(135deg,#C9A84C,#E4C46A)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', fontWeight: 800, color: '#0A1628', fontSize: 32, border: '3px solid #C9A84C' }}>{initials}</div>
            )}
            <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 18, color: '#0A1628', marginTop: 12 }}>{user.name}</div>
            <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: '#8A97B0' }}>{user.email}</div>
            <span style={{ display: 'inline-block', marginTop: 8, padding: '4px 14px', background: 'rgba(201,168,76,0.12)', borderRadius: 100, color: '#C9A84C', fontSize: 12, fontWeight: 700, fontFamily: "'Poppins',sans-serif", textTransform: 'uppercase' }}>Member</span>
          </div>

          {/* Account info */}
          <div style={{ background: '#F8F9FC', borderRadius: 12, padding: 16, marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: '#8A97B0' }}>Member Since</span>
              <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600, color: '#0A1628' }}>{new Date(user.joinedDate).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: '#8A97B0' }}>Last Login</span>
              <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600, color: '#0A1628' }}>{new Date(user.lastLogin).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
            </div>
          </div>

          {/* Edit Profile Form */}
          <h3 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 15, fontWeight: 700, color: '#0A1628', marginBottom: 16 }}>Edit Profile</h3>
          <form onSubmit={handleSaveProfile}>
            <Field label="Full Name" value={form.name} onChange={v => setForm(f => ({ ...f, name: v }))} placeholder="Your name" />
            <Field label="Phone" value={form.phone} onChange={v => setForm(f => ({ ...f, phone: v }))} placeholder="+91 98765 43210" />
            <Field label="Profile Photo URL" value={form.profilePhoto} onChange={v => setForm(f => ({ ...f, profilePhoto: v }))} placeholder="https://..." />
            <button type="submit" disabled={savingProfile} style={{ width: '100%', padding: '13px', background: 'linear-gradient(135deg,#A8872E,#C9A84C)', border: 'none', borderRadius: 12, fontFamily: "'Poppins',sans-serif", fontSize: 14, fontWeight: 700, color: '#0A1628', cursor: 'pointer', opacity: savingProfile ? 0.7 : 1 }}>
              {savingProfile ? 'Saving...' : 'Save Changes →'}
            </button>
          </form>
        </div>

        {/* Change Password */}
        <div style={{ background: 'white', borderRadius: 20, padding: 28, boxShadow: '0 4px 24px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0' }}>
          <h3 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 15, fontWeight: 700, color: '#0A1628', marginBottom: 20 }}>🔒 Change Password</h3>
          <form onSubmit={handleChangePw}>
            <Field label="Current Password" value={pwForm.current} onChange={v => setPwForm(f => ({ ...f, current: v }))} type="password" placeholder="••••••••" />
            <Field label="New Password" value={pwForm.newPw} onChange={v => setPwForm(f => ({ ...f, newPw: v }))} type="password" placeholder="Min 6 characters" />
            <Field label="Confirm New Password" value={pwForm.confirm} onChange={v => setPwForm(f => ({ ...f, confirm: v }))} type="password" placeholder="Repeat new password" />
            <button type="submit" disabled={savingPw} style={{ width: '100%', padding: '13px', background: '#0A1628', border: 'none', borderRadius: 12, fontFamily: "'Poppins',sans-serif", fontSize: 14, fontWeight: 700, color: 'white', cursor: 'pointer', opacity: savingPw ? 0.7 : 1, marginTop: 4 }}>
              {savingPw ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>
      </div>
      {toast && <Toast msg={toast.msg} type={toast.type} onDone={() => setToast(null)} />}
    </div>
  );
}
