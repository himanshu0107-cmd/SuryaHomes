'use client';
import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { clearSession, getLoggedInUser } from '@/lib/rbac';
import { seedIfNeeded } from '@/lib/rbacSeed';

const NAV_ITEMS = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
  { href: '/admin/properties', label: 'Properties', icon: '🏠' },
  { href: '/admin/property-videos', label: 'Property Videos', icon: '🎥' },
  { href: '/admin/approvals', label: 'Approvals', icon: '✅' },
  { href: '/admin/users', label: 'Users', icon: '👥' },
  { href: '/admin/inquiries', label: 'Inquiries', icon: '💬' },
  { href: '/admin/blog', label: 'Blog', icon: '📝' },
  { href: '/admin/featured', label: 'Featured & Banner', icon: '⭐' },
  { href: '/admin/reports', label: 'Reports & Export', icon: '📈' },
  { href: '/admin/settings', label: 'Site Settings', icon: '⚙️' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [adminName, setAdminName] = useState('Admin');

  useEffect(() => {
    seedIfNeeded();
    const user = getLoggedInUser();
    if (!user || user.role !== 'admin') {
      router.push('/');
      return;
    }
    setAdminName(user.name);
    setIsAuthenticated(true);
    setIsLoading(false);
    // maintain legacy token
    if (!localStorage.getItem('surya_admin_token')) {
      localStorage.setItem('surya_admin_token', 'admin-token-' + Date.now());
    }
  }, [router]);

  const handleLogout = () => {
    clearSession();
    router.push('/');
  };

  if (isLoading) return (
    <div style={{ minHeight: '100vh', background: '#060e1c', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ width: 48, height: 48, border: '3px solid rgba(201,168,76,0.3)', borderTopColor: '#C9A84C', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 16px' }} />
        <p style={{ color: 'rgba(255,255,255,0.5)', fontFamily: "'Poppins',sans-serif", fontSize: 14 }}>Loading admin panel...</p>
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );

  if (!isAuthenticated) return null;

  const isActive = (href: string) => pathname === href || (href !== '/admin/dashboard' && pathname.startsWith(href));

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F8F9FC' }}>
      {/* Sidebar */}
      <aside style={{
        width: 240, background: '#0A1628', display: 'flex', flexDirection: 'column',
        position: 'fixed', top: 0, bottom: 0, left: sidebarOpen ? 0 : '-240px',
        zIndex: 100, transition: 'left 0.3s ease', boxShadow: '4px 0 24px rgba(0,0,0,0.3)',
        overflowY: 'auto',
      }} className="admin-sidebar">
        {/* Logo */}
        <div style={{ padding: '22px 20px', borderBottom: '1px solid rgba(201,168,76,0.2)', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <img src="/Logo_1-transparent.png" alt="logo" width={32} height={32} style={{ objectFit: 'contain' }} />
              <div>
                <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, color: 'white', fontSize: 15 }}>Surya Homes</div>
                <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 9, color: '#C9A84C', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Admin Panel</div>
              </div>
            </div>
            <button onClick={() => setSidebarOpen(false)} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', fontSize: 18, padding: 4, display: 'flex', alignItems: 'center' }} className="admin-close-btn">✕</button>
          </div>
        </div>

        {/* Admin info */}
        <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(201,168,76,0.06)', flexShrink: 0 }}>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#C9A84C,#E4C46A)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 6, fontWeight: 700, color: '#0A1628', fontSize: 14 }}>
            {adminName?.charAt(0)}
          </div>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, color: 'white', fontSize: 13 }}>{adminName}</div>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 10, color: '#C9A84C', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Administrator</div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '12px 10px' }}>
          {NAV_ITEMS.map(item => {
            const active = isActive(item.href);
            return (
              <a key={item.href} href={item.href}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px',
                  borderRadius: 10, marginBottom: 2, textDecoration: 'none',
                  fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: active ? 700 : 500,
                  background: active ? 'linear-gradient(135deg,#C9A84C,#E4C46A)' : 'transparent',
                  color: active ? '#0A1628' : 'rgba(255,255,255,0.7)',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { if (!active) (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.07)'; }}
                onMouseLeave={e => { if (!active) (e.currentTarget as HTMLAnchorElement).style.background = 'transparent'; }}>
                <span style={{ fontSize: 15 }}>{item.icon}</span>
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* View Website + Logout */}
        <div style={{ padding: '12px 10px', borderTop: '1px solid rgba(201,168,76,0.15)', flexShrink: 0 }}>
          {/* View Website as Admin button */}
          <a href="/" style={{
            display: 'flex', alignItems: 'center', gap: 10, padding: '11px 14px',
            borderRadius: 10, marginBottom: 8, textDecoration: 'none',
            fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600,
            background: 'linear-gradient(135deg,rgba(201,168,76,0.18),rgba(201,168,76,0.08))',
            border: '1px solid rgba(201,168,76,0.35)',
            color: '#E4C46A', transition: 'all 0.2s',
          }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'linear-gradient(135deg,rgba(201,168,76,0.3),rgba(201,168,76,0.15))'; (e.currentTarget as HTMLAnchorElement).style.color = '#fff'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'linear-gradient(135deg,rgba(201,168,76,0.18),rgba(201,168,76,0.08))'; (e.currentTarget as HTMLAnchorElement).style.color = '#E4C46A'; }}>
            <span style={{ fontSize: 16 }}>🌐</span>
            <span>View Website</span>
            <span style={{ marginLeft: 'auto', fontSize: 11, opacity: 0.7 }}>↗</span>
          </a>
          <button onClick={handleLogout} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderRadius: 10, border: '1px solid rgba(239,68,68,0.3)', background: 'rgba(239,68,68,0.07)', color: '#fc8181', fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(239,68,68,0.14)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(239,68,68,0.07)'; }}>
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && <div onClick={() => setSidebarOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 99 }} className="admin-overlay" />}

      {/* Main */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }} className="admin-main">
        {/* Header */}
        <header style={{ background: 'white', borderBottom: '1px solid #E2E6F0', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 50, boxShadow: '0 1px 8px rgba(10,22,40,0.06)' }}>
          <button onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 22, color: '#0A1628', padding: '4px 8px', borderRadius: 8 }}>
            ☰
          </button>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: '#8A97B0' }}>
            Surya Homes Admin — <span style={{ color: '#0A1628', fontWeight: 600 }}>Full Access</span>
          </div>
        </header>

        <main style={{ flex: 1, padding: '28px 24px', maxWidth: 1300, width: '100%', margin: '0 auto' }}>
          {children}
        </main>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (min-width: 960px) {
          .admin-sidebar { left: 0 !important; position: sticky !important; top: 0 !important; height: 100vh !important; }
          .admin-close-btn { display: none !important; }
          .admin-overlay { display: none !important; }
          .admin-main { margin-left: 0 !important; }
        }
      `}</style>
    </div>
  );
}
