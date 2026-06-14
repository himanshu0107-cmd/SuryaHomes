'use client';
import { useEffect, useState } from 'react';
import { getPendingProperties, approveProperty, rejectProperty, RBACProperty } from '@/lib/rbac';

function Toast({ msg, type, onDone }: { msg: string; type: 'success' | 'error'; onDone: () => void }) {
  useEffect(() => { const t = setTimeout(onDone, 3000); return () => clearTimeout(t); }, [onDone]);
  return <div style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 9999, padding: '14px 22px', borderRadius: 12, background: type === 'success' ? '#0f7b4a' : '#c0392b', color: 'white', fontFamily: "'Poppins',sans-serif", fontSize: 14, fontWeight: 600, boxShadow: '0 8px 32px rgba(0,0,0,0.25)' }}>{type === 'success' ? '✅' : '❌'} {msg}</div>;
}

function RejectModal({ property, onClose, onReject }: { property: RBACProperty; onClose: () => void; onReject: (reason: string) => void }) {
  const [reason, setReason] = useState('');
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(6,14,28,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }} onClick={onClose}>
      <div style={{ background: 'white', borderRadius: 20, padding: 32, width: '100%', maxWidth: 460 }} onClick={e => e.stopPropagation()}>
        <h3 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 18, fontWeight: 700, color: '#0A1628', marginBottom: 6 }}>Reject Property</h3>
        <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: '#8A97B0', marginBottom: 20 }}>Provide a reason for rejection (shown to the user)</p>
        <textarea value={reason} onChange={e => setReason(e.target.value)} rows={4} placeholder="e.g. Missing RERA documentation, incorrect pricing..." style={{ width: '100%', padding: '12px 16px', border: '1.5px solid #E2E6F0', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontSize: 14, resize: 'vertical', outline: 'none', boxSizing: 'border-box', color: '#0A1628' }} />
        <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
          <button onClick={onClose} style={{ flex: 1, padding: '12px', border: '1.5px solid #E2E6F0', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 14, cursor: 'pointer', background: 'white', color: '#0A1628' }}>Cancel</button>
          <button onClick={() => reason.trim() && onReject(reason.trim())} disabled={!reason.trim()} style={{ flex: 2, padding: '12px', background: '#ef4444', border: 'none', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 14, cursor: 'pointer', color: 'white', opacity: !reason.trim() ? 0.6 : 1 }}>
            Reject with Reason
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ApprovalsPage() {
  const [pending, setPending] = useState<RBACProperty[]>([]);
  const [rejectTarget, setRejectTarget] = useState<RBACProperty | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const load = () => setPending(getPendingProperties());
  useEffect(() => { load(); }, []);

  const handleApprove = (id: string) => {
    approveProperty(id);
    setToast({ msg: 'Property approved successfully!', type: 'success' });
    load();
  };

  const handleReject = (reason: string) => {
    if (!rejectTarget) return;
    rejectProperty(rejectTarget.id, reason);
    setToast({ msg: 'Property rejected.', type: 'error' });
    setRejectTarget(null);
    load();
  };

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#C9A84C', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Review Queue</div>
        <h1 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 28, fontWeight: 800, color: '#0A1628', margin: 0 }}>Pending Approvals ✅</h1>
        <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: '#8A97B0', marginTop: 6 }}>{pending.length} {pending.length === 1 ? 'property' : 'properties'} awaiting review</p>
      </div>

      {pending.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '80px 20px', background: 'white', borderRadius: 20, border: '1px solid #E2E6F0', boxShadow: '0 4px 24px rgba(10,22,40,0.06)' }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>🎉</div>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 22, color: '#0A1628', marginBottom: 8 }}>All clear!</div>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: '#8A97B0' }}>No properties are pending approval</div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {pending.map(p => (
            <div key={p.id} style={{ background: 'white', borderRadius: 18, overflow: 'hidden', boxShadow: '0 2px 12px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0', display: 'flex', flexWrap: 'wrap' }}>
              <img src={p.imageUrl} alt={p.title} style={{ width: 200, height: 160, objectFit: 'cover', flexShrink: 0 }} />
              <div style={{ flex: 1, padding: '20px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minWidth: 0 }}>
                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8, alignItems: 'center' }}>
                    <span style={{ padding: '4px 12px', background: 'rgba(245,158,11,0.1)', color: '#f59e0b', borderRadius: 100, fontFamily: "'Poppins',sans-serif", fontSize: 12, fontWeight: 700 }}>⏳ Pending</span>
                    <span style={{ padding: '4px 12px', background: 'rgba(201,168,76,0.1)', color: '#8B6F47', borderRadius: 100, fontFamily: "'Poppins',sans-serif", fontSize: 12, fontWeight: 700 }}>{p.type}</span>
                  </div>
                  <h3 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 16, fontWeight: 700, color: '#0A1628', margin: '0 0 6px' }}>{p.title}</h3>
                  <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: '#8A97B0', margin: '0 0 8px' }}>📍 {p.location}</p>
                  <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', marginBottom: 8 }}>
                    <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 18, fontWeight: 800, color: '#C9A84C' }}>{p.priceLabel}</span>
                    {p.bedrooms > 0 && <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: '#4A5568', display: 'flex', alignItems: 'center' }}>🛏 {p.bedrooms} BHK</span>}
                    <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: '#4A5568', display: 'flex', alignItems: 'center' }}>📐 {p.area} sq ft</span>
                  </div>
                  <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: '#4A5568', margin: '0 0 6px', lineHeight: 1.6 }}>{p.description}</p>
                  <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, color: '#8A97B0' }}>RERA: {p.reraNumber} &nbsp;|&nbsp; Added: {new Date(p.addedDate).toLocaleDateString('en-IN')}</div>
                </div>
                <div style={{ display: 'flex', gap: 12, marginTop: 16, flexWrap: 'wrap' }}>
                  <button onClick={() => handleApprove(p.id)} style={{ padding: '11px 24px', background: 'linear-gradient(135deg,#0f7b4a,#10b981)', border: 'none', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 13, color: 'white', cursor: 'pointer' }}>
                    ✅ Approve Property
                  </button>
                  <button onClick={() => setRejectTarget(p)} style={{ padding: '11px 24px', background: 'rgba(239,68,68,0.08)', border: '1.5px solid rgba(239,68,68,0.3)', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 13, color: '#ef4444', cursor: 'pointer' }}>
                    ❌ Reject with Reason
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {rejectTarget && <RejectModal property={rejectTarget} onClose={() => setRejectTarget(null)} onReject={handleReject} />}
      {toast && <Toast msg={toast.msg} type={toast.type} onDone={() => setToast(null)} />}
    </div>
  );
}
