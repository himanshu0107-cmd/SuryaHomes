'use client';
import React, { useEffect, useState, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { clearSession, getLoggedInUser, RBACUser } from '@/lib/rbac';
import { seedIfNeeded } from '@/lib/rbacSeed';

const NAV = [
  { href: '/user/dashboard', label: 'Browse Properties', icon: '🏠' },
  { href: '/user/wishlist', label: 'My Wishlist', icon: '❤️' },
  { href: '/user/inquiries', label: 'My Inquiries', icon: '💬' },
  { href: '/user/visits', label: 'My Visits', icon: '📅' },
  { href: '/user/profile', label: 'My Profile', icon: '👤' },
];

export default function UserLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<RBACUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    seedIfNeeded();
    const u = getLoggedInUser();
    if (!u) { router.push('/'); return; }
    if (u.role === 'admin') { router.push('/admin/dashboard'); return; }
    setUser(u);
    setLoading(false);
  }, [router]);

  const handleLogout = useCallback(() => {
    clearSession();
    router.push('/');
  }, [router]);

  if (loading) return (
    <div style={{ minHeight: '100vh', background: '#060e1c', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ width: 48, height: 48, border: '3px solid rgba(201,168,76,0.3)', borderTopColor: '#C9A84C', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 16px' }} />
        <p style={{ color: 'rgba(255,255,255,0.5)', fontFamily: "'Poppins',sans-serif", fontSize: 14 }}>Loading...</p>
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: '#F8F9FC', display: 'flex' }}>
      {/* Sidebar */}
      <aside style={{
        width: 260, background: '#0A1628', display: 'flex', flexDirection: 'column',
        position: 'fixed', top: 0, left: sidebarOpen ? 0 : '-260px', height: '100vh',
        zIndex: 100, transition: 'left 0.3s ease', boxShadow: '4px 0 24px rgba(0,0,0,0.3)',
      }}
        className="user-sidebar">
        {/* Logo */}
        <div style={{ padding: '24px 20px', borderBottom: '1px solid rgba(201,168,76,0.2)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <img src="/Logo_1-transparent.png" alt="logo" width={36} height={36} style={{ objectFit: 'contain' }} />
            <div>
              <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, color: 'white', fontSize: 16 }}>Surya Homes</div>
              <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 10, color: '#C9A84C', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Member Portal</div>
            </div>
          </div>
        </div>

        {/* User info */}
        <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(201,168,76,0.06)' }}>
          <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg,#C9A84C,#E4C46A)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 8, fontWeight: 700, color: '#0A1628', fontSize: 16 }}>
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, color: 'white', fontSize: 14, marginBottom: 2 }}>{user?.name}</div>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, color: 'rgba(255,255,255,0.45)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.email}</div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '12px 12px' }}>
          {NAV.map(item => {
            const active = pathname === item.href;
            return (
              <a key={item.href} href={item.href}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: '11px 16px',
                  borderRadius: 10, marginBottom: 4, textDecoration: 'none',
                  fontFamily: "'Poppins',sans-serif", fontSize: 13.5, fontWeight: active ? 700 : 500,
                  background: active ? 'linear-gradient(135deg,#C9A84C,#E4C46A)' : 'transparent',
                  color: active ? '#0A1628' : 'rgba(255,255,255,0.72)',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { if (!active) (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.07)'; }}
                onMouseLeave={e => { if (!active) (e.currentTarget as HTMLAnchorElement).style.background = 'transparent'; }}>
                <span style={{ fontSize: 16 }}>{item.icon}</span>
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Logout */}
        <div style={{ padding: '16px 12px', borderTop: '1px solid rgba(201,168,76,0.15)' }}>
          <button onClick={handleLogout}
            style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '11px 16px', borderRadius: 10, border: '1px solid rgba(201,168,76,0.3)', background: 'rgba(201,168,76,0.08)', color: '#C9A84C', fontFamily: "'Poppins',sans-serif", fontSize: 13.5, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }}>
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && <div onClick={() => setSidebarOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 99 }} />}

      {/* Main */}
      <div style={{ flex: 1, marginLeft: 0, display: 'flex', flexDirection: 'column', minHeight: '100vh' }} className="user-main">
        {/* Top bar */}
        <header style={{ background: 'white', borderBottom: '1px solid #E2E6F0', padding: '0 24px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 50, boxShadow: '0 1px 8px rgba(10,22,40,0.06)' }}>
          <button onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 22, color: '#0A1628', padding: '4px 8px', borderRadius: 8, display: 'flex', alignItems: 'center' }}>
            ☰
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 13, color: '#0A1628' }}>{user?.name}</div>
              <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, color: '#8A97B0' }}>Member</div>
            </div>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#C9A84C,#E4C46A)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#0A1628', fontSize: 14 }}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, padding: '28px 24px', maxWidth: 1200, width: '100%', margin: '0 auto' }}>
          {children}
        </main>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (min-width: 900px) {
          .user-sidebar { left: 0 !important; position: sticky !important; top: 0 !important; height: 100vh !important; flex-shrink: 0; }
          .user-main { margin-left: 0 !important; }
        }
      `}</style>
    </div>
  );
}
