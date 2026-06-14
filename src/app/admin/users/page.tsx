'use client';
import { useEffect, useState } from 'react';
import { getUsers, upsertUser, deleteUser, RBACUser } from '@/lib/rbac';

function Toast({ msg, type, onDone }: { msg: string; type: 'success' | 'error'; onDone: () => void }) {
  useEffect(() => { const t = setTimeout(onDone, 3000); return () => clearTimeout(t); }, [onDone]);
  return <div style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 9999, padding: '14px 22px', borderRadius: 12, background: type === 'success' ? '#0f7b4a' : '#c0392b', color: 'white', fontFamily: "'Poppins',sans-serif", fontSize: 14, fontWeight: 600, boxShadow: '0 8px 32px rgba(0,0,0,0.25)' }}>{type === 'success' ? '✅' : '❌'} {msg}</div>;
}

const ROLE_COLORS: Record<string, { bg: string; color: string }> = {
  admin: { bg: 'rgba(201,168,76,0.12)', color: '#8B6F47' },
  user: { bg: 'rgba(59,130,246,0.1)', color: '#3b82f6' },
};
const STATUS_COLORS: Record<string, { bg: string; color: string }> = {
  active: { bg: 'rgba(16,185,129,0.1)', color: '#10b981' },
  inactive: { bg: 'rgba(107,114,128,0.1)', color: '#6b7280' },
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<RBACUser[]>([]);
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const load = () => setUsers(getUsers().sort((a, b) => new Date(b.joinedDate).getTime() - new Date(a.joinedDate).getTime()));
  useEffect(() => { load(); }, []);

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const toggleStatus = (user: RBACUser) => {
    const updated = { ...user, status: user.status === 'active' ? 'inactive' as const : 'active' as const };
    upsertUser(updated);
    setToast({ msg: `Account ${updated.status === 'active' ? 'activated' : 'deactivated'}`, type: 'success' });
    load();
  };

  const toggleRole = (user: RBACUser) => {
    if (!confirm(`Promote ${user.name} to admin?`)) return;
    upsertUser({ ...user, role: user.role === 'admin' ? 'user' : 'admin' });
    setToast({ msg: 'Role updated', type: 'success' });
    load();
  };

  const handleDelete = (user: RBACUser) => {
    if (!confirm(`Delete user "${user.name}"? This cannot be undone.`)) return;
    deleteUser(user.id);
    setToast({ msg: 'User deleted', type: 'error' });
    load();
  };

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#C9A84C', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Management</div>
        <h1 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 28, fontWeight: 800, color: '#0A1628', margin: 0 }}>User Management 👥</h1>
        <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: '#8A97B0', marginTop: 6 }}>{users.length} total registered users</p>
      </div>

      {/* Search */}
      <div style={{ background: 'white', borderRadius: 14, padding: '16px 20px', marginBottom: 20, boxShadow: '0 2px 12px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0' }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search by name or email..." style={{ width: '100%', padding: '11px 16px', border: '1.5px solid #E2E6F0', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontSize: 14, outline: 'none', color: '#0A1628', boxSizing: 'border-box' }} onFocus={e => e.currentTarget.style.borderColor = '#C9A84C'} onBlur={e => e.currentTarget.style.borderColor = '#E2E6F0'} />
      </div>

      {/* Table */}
      <div style={{ background: 'white', borderRadius: 18, boxShadow: '0 2px 12px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead style={{ background: '#F8F9FC' }}>
              <tr>
                {['User', 'Email', 'Phone', 'Role', 'Status', 'Joined', 'Last Login', 'Actions'].map(h => (
                  <th key={h} style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, color: '#0A1628', padding: '14px 16px', textAlign: 'left', fontSize: 12, whiteSpace: 'nowrap', borderBottom: '1px solid #E2E6F0' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(u => {
                const rc = ROLE_COLORS[u.role] || ROLE_COLORS.user;
                const sc = STATUS_COLORS[u.status] || STATUS_COLORS.active;
                return (
                  <tr key={u.id} style={{ borderBottom: '1px solid #F1F3F8' }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#FAFBFE')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#C9A84C,#E4C46A)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#0A1628', fontSize: 14, flexShrink: 0 }}>{u.name?.charAt(0).toUpperCase()}</div>
                        <span style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, color: '#0A1628' }}>{u.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: '14px 16px', fontFamily: "'Poppins',sans-serif", color: '#4A5568' }}>{u.email}</td>
                    <td style={{ padding: '14px 16px', fontFamily: "'Poppins',sans-serif", color: '#4A5568' }}>{u.phone}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ padding: '4px 12px', background: rc.bg, color: rc.color, borderRadius: 100, fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, textTransform: 'capitalize' }}>{u.role}</span>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ padding: '4px 12px', background: sc.bg, color: sc.color, borderRadius: 100, fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, textTransform: 'capitalize' }}>{u.status}</span>
                    </td>
                    <td style={{ padding: '14px 16px', fontFamily: "'Poppins',sans-serif", color: '#8A97B0', whiteSpace: 'nowrap' }}>{new Date(u.joinedDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                    <td style={{ padding: '14px 16px', fontFamily: "'Poppins',sans-serif", color: '#8A97B0', whiteSpace: 'nowrap' }}>{new Date(u.lastLogin).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        <button onClick={() => toggleStatus(u)} style={{ padding: '6px 12px', background: u.status === 'active' ? 'rgba(107,114,128,0.1)' : 'rgba(16,185,129,0.1)', border: 'none', borderRadius: 8, fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: u.status === 'active' ? '#6b7280' : '#10b981', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                          {u.status === 'active' ? 'Deactivate' : 'Activate'}
                        </button>
                        {u.role === 'user' && (
                          <button onClick={() => toggleRole(u)} style={{ padding: '6px 12px', background: 'rgba(201,168,76,0.1)', border: 'none', borderRadius: 8, fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#8B6F47', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                            → Admin
                          </button>
                        )}
                        <button onClick={() => handleDelete(u)} style={{ padding: '6px 12px', background: 'rgba(239,68,68,0.08)', border: 'none', borderRadius: 8, fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#ef4444', cursor: 'pointer' }}>
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px', fontFamily: "'Poppins',sans-serif", color: '#8A97B0' }}>No users found</div>
        )}
      </div>
      {toast && <Toast msg={toast.msg} type={toast.type} onDone={() => setToast(null)} />}
    </div>
  );
}
