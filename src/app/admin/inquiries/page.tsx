'use client';
import { useEffect, useState } from 'react';
import { getInquiries, updateInquiryStatus, RBACInquiry, InquiryStatus } from '@/lib/rbac';

function Toast({ msg, type, onDone }: { msg: string; type: 'success' | 'error'; onDone: () => void }) {
  useEffect(() => { const t = setTimeout(onDone, 3000); return () => clearTimeout(t); }, [onDone]);
  return <div style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 9999, padding: '14px 22px', borderRadius: 12, background: type === 'success' ? '#0f7b4a' : '#c0392b', color: 'white', fontFamily: "'Poppins',sans-serif", fontSize: 14, fontWeight: 600, boxShadow: '0 8px 32px rgba(0,0,0,0.25)' }}>{type === 'success' ? '✅' : '❌'} {msg}</div>;
}

function NoteModal({ inquiry, onClose, onSave }: { inquiry: RBACInquiry; onClose: () => void; onSave: (status: InquiryStatus, note: string) => void }) {
  const [status, setStatus] = useState<InquiryStatus>(inquiry.status);
  const [note, setNote] = useState(inquiry.adminNote || '');
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(6,14,28,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }} onClick={onClose}>
      <div style={{ background: 'white', borderRadius: 20, padding: 32, width: '100%', maxWidth: 500 }} onClick={e => e.stopPropagation()}>
        <h3 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 18, fontWeight: 700, color: '#0A1628', marginBottom: 6 }}>Manage Inquiry</h3>
        <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: '#8A97B0', marginBottom: 20 }}>{inquiry.propertyTitle} — from {inquiry.userName}</p>
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#4A5568', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Status</label>
          <select value={status} onChange={e => setStatus(e.target.value as InquiryStatus)} style={{ width: '100%', padding: '11px 16px', border: '1.5px solid #E2E6F0', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontSize: 14, outline: 'none', color: '#0A1628', background: 'white', boxSizing: 'border-box' }}>
            <option value="New">New</option>
            <option value="Replied">Replied</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
        <div style={{ marginBottom: 20 }}>
          <label style={{ display: 'block', fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#4A5568', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Internal Note / Reply</label>
          <textarea value={note} onChange={e => setNote(e.target.value)} rows={4} placeholder="Add a note or reply visible to the user..." style={{ width: '100%', padding: '12px 16px', border: '1.5px solid #E2E6F0', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontSize: 14, resize: 'vertical', outline: 'none', boxSizing: 'border-box', color: '#0A1628' }} />
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={onClose} style={{ flex: 1, padding: '12px', border: '1.5px solid #E2E6F0', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 14, cursor: 'pointer', background: 'white', color: '#0A1628' }}>Cancel</button>
          <button onClick={() => onSave(status, note)} style={{ flex: 2, padding: '12px', background: 'linear-gradient(135deg,#A8872E,#C9A84C)', border: 'none', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 14, cursor: 'pointer', color: '#0A1628' }}>Save Changes →</button>
        </div>
      </div>
    </div>
  );
}

const STATUS_COLORS: Record<string, { bg: string; color: string }> = {
  New: { bg: 'rgba(59,130,246,0.1)', color: '#3b82f6' },
  Replied: { bg: 'rgba(16,185,129,0.1)', color: '#10b981' },
  Closed: { bg: 'rgba(107,114,128,0.1)', color: '#6b7280' },
};

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<RBACInquiry[]>([]);
  const [filterStatus, setFilterStatus] = useState('All');
  const [selected, setSelected] = useState<RBACInquiry | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const load = () => setInquiries(getInquiries().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  useEffect(() => { load(); }, []);

  const handleSave = (status: InquiryStatus, note: string) => {
    if (!selected) return;
    updateInquiryStatus(selected.id, status, note);
    setToast({ msg: 'Inquiry updated!', type: 'success' });
    setSelected(null);
    load();
  };

  const filtered = filterStatus === 'All' ? inquiries : inquiries.filter(i => i.status === filterStatus);

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#C9A84C', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Contact Management</div>
        <h1 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 28, fontWeight: 800, color: '#0A1628', margin: 0 }}>Inquiries 💬</h1>
        <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: '#8A97B0', marginTop: 6 }}>{inquiries.length} total inquiries</p>
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {['All', 'New', 'Replied', 'Closed'].map(s => (
          <button key={s} onClick={() => setFilterStatus(s)} style={{ padding: '8px 18px', borderRadius: 100, border: '1.5px solid', fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', borderColor: filterStatus === s ? '#C9A84C' : '#E2E6F0', background: filterStatus === s ? '#C9A84C' : 'white', color: filterStatus === s ? '#0A1628' : '#4A5568' }}>
            {s} {s !== 'All' && `(${inquiries.filter(i => i.status === s).length})`}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {filtered.map(inq => {
          const sc = STATUS_COLORS[inq.status] || STATUS_COLORS.New;
          return (
            <div key={inq.id} style={{ background: 'white', borderRadius: 16, padding: '20px 24px', boxShadow: '0 2px 12px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 12 }}>
                <div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', marginBottom: 6 }}>
                    <span style={{ padding: '4px 12px', background: sc.bg, color: sc.color, borderRadius: 100, fontFamily: "'Poppins',sans-serif", fontSize: 12, fontWeight: 700 }}>{inq.status}</span>
                    <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, color: '#8A97B0' }}>{new Date(inq.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 15, color: '#0A1628' }}>🏠 {inq.propertyTitle}</div>
                </div>
                <button onClick={() => setSelected(inq)} style={{ padding: '9px 18px', background: 'linear-gradient(135deg,#A8872E,#C9A84C)', border: 'none', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontSize: 12, fontWeight: 700, color: '#0A1628', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                  Manage →
                </button>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, marginBottom: 12 }}>
                <div><span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#8A97B0', textTransform: 'uppercase', display: 'block' }}>From</span><span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: '#0A1628', fontWeight: 600 }}>{inq.userName}</span></div>
                <div><span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#8A97B0', textTransform: 'uppercase', display: 'block' }}>Email</span><span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: '#4A5568' }}>{inq.userEmail}</span></div>
                <div><span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#8A97B0', textTransform: 'uppercase', display: 'block' }}>Phone</span><span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: '#4A5568' }}>{inq.userPhone}</span></div>
              </div>
              <div style={{ background: '#F8F9FC', borderRadius: 10, padding: '10px 14px', marginBottom: inq.adminNote ? 10 : 0 }}>
                <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, color: '#4A5568', lineHeight: 1.6 }}>{inq.message}</span>
              </div>
              {inq.adminNote && (
                <div style={{ background: 'rgba(201,168,76,0.06)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 10, padding: '10px 14px', marginTop: 10 }}>
                  <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#C9A84C', display: 'block', marginBottom: 4 }}>Your Note:</span>
                  <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, color: '#4A5568' }}>{inq.adminNote}</span>
                </div>
              )}
            </div>
          );
        })}
        {filtered.length === 0 && <div style={{ textAlign: 'center', padding: 60, fontFamily: "'Poppins',sans-serif", color: '#8A97B0' }}>No inquiries found</div>}
      </div>

      {selected && <NoteModal inquiry={selected} onClose={() => setSelected(null)} onSave={handleSave} />}
      {toast && <Toast msg={toast.msg} type={toast.type} onDone={() => setToast(null)} />}
    </div>
  );
}
