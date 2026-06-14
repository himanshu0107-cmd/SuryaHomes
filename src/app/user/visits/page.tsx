'use client';
import { useEffect, useState } from 'react';
import { getLoggedInUser, getUserVisits, cancelVisit, RBACVisit, RBACUser } from '@/lib/rbac';

function Toast({ msg, type, onDone }: { msg: string; type: 'success' | 'error'; onDone: () => void }) {
  useEffect(() => { const t = setTimeout(onDone, 2500); return () => clearTimeout(t); }, [onDone]);
  return <div style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 9999, padding: '14px 22px', borderRadius: 12, background: type === 'success' ? '#0f7b4a' : '#c0392b', color: 'white', fontFamily: "'Poppins',sans-serif", fontSize: 14, fontWeight: 600, boxShadow: '0 8px 32px rgba(0,0,0,0.25)' }}>{type === 'success' ? '✅' : '❌'} {msg}</div>;
}

const STATUS_STYLES: Record<string, { bg: string; color: string; icon: string }> = {
  scheduled: { bg: 'rgba(59,130,246,0.1)', color: '#3b82f6', icon: '📅' },
  completed: { bg: 'rgba(16,185,129,0.1)', color: '#10b981', icon: '✅' },
  cancelled: { bg: 'rgba(239,68,68,0.1)', color: '#ef4444', icon: '❌' },
};

export default function MyVisitsPage() {
  const [user, setUser] = useState<RBACUser | null>(null);
  const [visits, setVisits] = useState<RBACVisit[]>([]);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const load = () => {
    const u = getLoggedInUser();
    if (!u) return;
    setUser(u);
    setVisits(getUserVisits(u.id).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  };

  useEffect(() => { load(); }, []);

  const handleCancel = (id: string) => {
    if (!confirm('Cancel this visit?')) return;
    cancelVisit(id);
    setToast({ msg: 'Visit cancelled', type: 'success' });
    load();
  };

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#C9A84C', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Scheduled Visits</div>
        <h1 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 28, fontWeight: 800, color: '#0A1628', margin: 0 }}>My Visits 📅</h1>
        <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: '#8A97B0', marginTop: 6 }}>{visits.length} total visits</p>
      </div>

      {visits.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '80px 20px', background: 'white', borderRadius: 20, boxShadow: '0 4px 24px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0' }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>📅</div>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 22, color: '#0A1628', marginBottom: 8 }}>No visits scheduled</div>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: '#8A97B0', marginBottom: 24 }}>Schedule a visit from any property listing</div>
          <a href="/user/dashboard" style={{ display: 'inline-block', padding: '12px 28px', background: 'linear-gradient(135deg,#A8872E,#C9A84C)', borderRadius: 12, fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 14, color: '#0A1628', textDecoration: 'none' }}>Browse Properties →</a>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {visits.map(v => {
            const ss = STATUS_STYLES[v.status] || STATUS_STYLES.scheduled;
            const visitDate = new Date(v.date + 'T' + v.time);
            const isPast = visitDate < new Date();
            return (
              <div key={v.id} style={{ background: 'white', borderRadius: 16, padding: '24px', boxShadow: '0 2px 12px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0', display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    <span style={{ fontSize: 20 }}>{ss.icon}</span>
                    <span style={{ padding: '4px 12px', background: ss.bg, color: ss.color, borderRadius: 100, fontFamily: "'Poppins',sans-serif", fontSize: 12, fontWeight: 700, textTransform: 'capitalize' }}>{v.status}</span>
                  </div>
                  <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 16, color: '#0A1628', marginBottom: 4 }}>{v.propertyTitle}</div>
                  <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: '#8A97B0', marginBottom: 6 }}>📍 {v.propertyLocation}</div>
                  <div style={{ display: 'flex', gap: 20 }}>
                    <div>
                      <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, color: '#8A97B0', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 700 }}>Date</div>
                      <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: '#0A1628', fontWeight: 600 }}>{new Date(v.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                    </div>
                    <div>
                      <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, color: '#8A97B0', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 700 }}>Time</div>
                      <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: '#0A1628', fontWeight: 600 }}>{v.time}</div>
                    </div>
                  </div>
                </div>
                {v.status === 'scheduled' && !isPast && (
                  <button onClick={() => handleCancel(v.id)} style={{ padding: '10px 20px', background: 'rgba(239,68,68,0.08)', border: '1.5px solid rgba(239,68,68,0.3)', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600, color: '#ef4444', cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(239,68,68,0.15)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'rgba(239,68,68,0.08)')}>
                    Cancel Visit
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
      {toast && <Toast msg={toast.msg} type={toast.type} onDone={() => setToast(null)} />}
    </div>
  );
}
