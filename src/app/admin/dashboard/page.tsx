'use client';
import { useEffect, useState } from 'react';
import { getLoggedInUser, getActivityLogs, getRBACProperties, getUsers, getInquiries, getVisits, ActivityLog, RBACProperty } from '@/lib/rbac';
import { initializeStorage, getPropertyStats } from '@/lib/adminData';
import Link from 'next/link';

function StatCard({ label, value, icon, sub }: { label: string; value: number | string; icon: string; sub?: string }) {
  return (
    <div style={{ background: 'white', borderRadius: 16, padding: '22px 24px', boxShadow: '0 2px 12px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div>
        <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: '#8A97B0', fontWeight: 500, marginBottom: 4 }}>{label}</div>
        <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 30, fontWeight: 800, color: '#0A1628', lineHeight: 1 }}>{value}</div>
        {sub && <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, color: '#C9A84C', fontWeight: 600, marginTop: 4 }}>{sub}</div>}
      </div>
      <div style={{ width: 52, height: 52, borderRadius: 14, background: 'rgba(201,168,76,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>{icon}</div>
    </div>
  );
}

export default function AdminDashboard() {
  const [adminName, setAdminName] = useState('Admin');
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, users: 0, inquiriesToday: 0, approved: 0, featured: 0 });
  const [recentProps, setRecentProps] = useState<RBACProperty[]>([]);

  useEffect(() => {
    initializeStorage();
    const u = getLoggedInUser();
    if (u) setAdminName(u.name);

    const props = getRBACProperties();
    const users = getUsers();
    const inqs = getInquiries();
    const today = new Date().toDateString();
    const inquiriesToday = inqs.filter(i => new Date(i.date).toDateString() === today).length;

    setStats({
      total: props.length,
      pending: props.filter(p => p.approvalStatus === 'pending').length,
      users: users.filter(u => u.role === 'user').length,
      inquiriesToday,
      approved: props.filter(p => p.approvalStatus === 'approved').length,
      featured: props.filter(p => p.featured).length,
    });

    setRecentProps(props.slice().sort((a, b) => new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime()).slice(0, 6));
    setLogs(getActivityLogs().slice(0, 10));
  }, []);

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 28 }}>
        <div>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#C9A84C', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Admin Panel</div>
          <h1 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 28, fontWeight: 800, color: '#0A1628', margin: 0 }}>Welcome, {adminName} 👋</h1>
        </div>
        <Link href="/admin/properties" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '12px 22px', background: 'linear-gradient(135deg,#A8872E,#C9A84C)', borderRadius: 12, fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 14, color: '#0A1628', textDecoration: 'none' }}>
          ＋ Add Property
        </Link>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 18, marginBottom: 28 }}>
        <StatCard label="Total Properties" value={stats.total} icon="🏠" sub={`${stats.approved} approved`} />
        <StatCard label="Pending Approvals" value={stats.pending} icon="⏳" sub={stats.pending > 0 ? 'Needs review' : 'All clear!'} />
        <StatCard label="Registered Users" value={stats.users} icon="👥" />
        <StatCard label="Inquiries Today" value={stats.inquiriesToday} icon="💬" />
        <StatCard label="Featured" value={stats.featured} icon="⭐" />
        <StatCard label="Approved" value={stats.approved} icon="✅" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24, flexWrap: 'wrap' }}>
        {/* Recent Properties */}
        <div style={{ background: 'white', borderRadius: 18, padding: '24px', boxShadow: '0 2px 12px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0', minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
            <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 16, fontWeight: 700, color: '#0A1628', margin: 0 }}>Recent Properties</h2>
            <Link href="/admin/properties" style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600, color: '#C9A84C', textDecoration: 'none' }}>View All →</Link>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #E2E6F0' }}>
                  {['Title', 'Type', 'Price', 'Status', 'Approval'].map(h => (
                    <th key={h} style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, color: '#0A1628', padding: '8px 12px', textAlign: 'left', fontSize: 12 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentProps.map(p => (
                  <tr key={p.id} style={{ borderBottom: '1px solid #F1F3F8' }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#FAFBFE')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                    <td style={{ padding: '10px 12px', fontFamily: "'Poppins',sans-serif", fontWeight: 600, color: '#0A1628' }}>{p.title}</td>
                    <td style={{ padding: '10px 12px' }}>
                      <span style={{ padding: '3px 10px', background: 'rgba(201,168,76,0.1)', color: '#8B6F47', borderRadius: 100, fontSize: 11, fontWeight: 700, fontFamily: "'Poppins',sans-serif" }}>{p.type}</span>
                    </td>
                    <td style={{ padding: '10px 12px', fontFamily: "'Poppins',sans-serif", fontWeight: 700, color: '#C9A84C' }}>{p.priceLabel}</td>
                    <td style={{ padding: '10px 12px' }}>
                      <span style={{ padding: '3px 10px', background: p.activeStatus === 'active' ? 'rgba(16,185,129,0.1)' : 'rgba(107,114,128,0.1)', color: p.activeStatus === 'active' ? '#10b981' : '#6b7280', borderRadius: 100, fontSize: 11, fontWeight: 700, fontFamily: "'Poppins',sans-serif" }}>{p.activeStatus}</span>
                    </td>
                    <td style={{ padding: '10px 12px' }}>
                      <span style={{ padding: '3px 10px', background: p.approvalStatus === 'approved' ? 'rgba(16,185,129,0.1)' : p.approvalStatus === 'pending' ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.1)', color: p.approvalStatus === 'approved' ? '#10b981' : p.approvalStatus === 'pending' ? '#f59e0b' : '#ef4444', borderRadius: 100, fontSize: 11, fontWeight: 700, fontFamily: "'Poppins',sans-serif" }}>{p.approvalStatus}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity Log */}
        <div style={{ background: 'white', borderRadius: 18, padding: '24px', boxShadow: '0 2px 12px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0' }}>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 16, fontWeight: 700, color: '#0A1628', margin: '0 0 18px' }}>Recent Activity</h2>
          {logs.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 32, color: '#8A97B0', fontFamily: "'Poppins',sans-serif", fontSize: 14 }}>No activity yet</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {logs.map(log => (
                <div key={log.id} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#C9A84C', flexShrink: 0, marginTop: 5 }} />
                  <div>
                    <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: '#0A1628', lineHeight: 1.5 }}>{log.action}</div>
                    <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, color: '#8A97B0' }}>{new Date(log.timestamp).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
