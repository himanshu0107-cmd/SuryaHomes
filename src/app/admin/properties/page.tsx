'use client';
import { useEffect, useState } from 'react';
import {
  getRBACProperties, addRBACProperty, updateRBACProperty, deleteRBACProperty,
  approveProperty, rejectProperty, RBACProperty, getLoggedInUser,
} from '@/lib/rbac';

function Toast({ msg, type, onDone }: { msg: string; type: 'success' | 'error'; onDone: () => void }) {
  useEffect(() => { const t = setTimeout(onDone, 3000); return () => clearTimeout(t); }, [onDone]);
  return <div style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 9999, padding: '14px 22px', borderRadius: 12, background: type === 'success' ? '#0f7b4a' : '#c0392b', color: 'white', fontFamily: "'Poppins',sans-serif", fontSize: 14, fontWeight: 600, boxShadow: '0 8px 32px rgba(0,0,0,0.25)' }}>{type === 'success' ? '✅' : '❌'} {msg}</div>;
}

const EMPTY: Omit<RBACProperty, 'id' | 'addedDate'> = {
  title: '', type: 'Flat', price: 0, priceLabel: '', location: '', area: 0,
  bedrooms: 2, bathrooms: 2, description: '', imageUrl: '', reraNumber: '',
  featured: false, approvalStatus: 'approved', activeStatus: 'active', addedBy: 'admin',
};

function PropertyModal({ initial, onClose, onSave }: {
  initial: Omit<RBACProperty, 'id' | 'addedDate'> & { id?: string };
  onClose: () => void;
  onSave: (data: Omit<RBACProperty, 'id' | 'addedDate'>) => void;
}) {
  const [form, setForm] = useState({ ...EMPTY, ...initial });
  const [saving, setSaving] = useState(false);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.type === 'number' ? Number(e.target.value) : e.target.value }));
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => { onSave(form); setSaving(false); }, 500);
  };

  const inputStyle: React.CSSProperties = { width: '100%', padding: '10px 14px', border: '1.5px solid #E2E6F0', borderRadius: 8, fontFamily: "'Poppins',sans-serif", fontSize: 13, outline: 'none', color: '#0A1628', boxSizing: 'border-box', background: 'white' };
  const labelStyle: React.CSSProperties = { display: 'block', fontFamily: "'Poppins',sans-serif", fontSize: 10, fontWeight: 700, color: '#4A5568', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 5 };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(6,14,28,0.8)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '20px', overflowY: 'auto' }} onClick={onClose}>
      <div style={{ background: 'white', borderRadius: 20, padding: 32, width: '100%', maxWidth: 680, margin: 'auto', boxShadow: '0 24px 80px rgba(0,0,0,0.3)' }} onClick={e => e.stopPropagation()}>
        <h3 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 20, fontWeight: 700, color: '#0A1628', marginBottom: 24 }}>{initial.id ? '✏️ Edit Property' : '＋ Add New Property'}</h3>
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div style={{ gridColumn: '1/-1' }}>
              <label style={labelStyle}>Title *</label>
              <input required value={form.title} onChange={set('title')} placeholder="Property title..." style={inputStyle} onFocus={e => e.currentTarget.style.borderColor = '#C9A84C'} onBlur={e => e.currentTarget.style.borderColor = '#E2E6F0'} />
            </div>
            <div>
              <label style={labelStyle}>Type *</label>
              <select required value={form.type} onChange={set('type')} style={{ ...inputStyle, cursor: 'pointer' }}>
                {['Flat', 'Plot', 'Villa', 'Commercial'].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Price (₹) *</label>
              <input required type="number" value={form.price || ''} onChange={e => {
                const v = Number(e.target.value);
                const label = v >= 10000000 ? `₹${(v / 10000000).toFixed(1)} Cr` : v >= 100000 ? `₹${(v / 100000).toFixed(0)} L` : `₹${v.toLocaleString('en-IN')}`;
                setForm(f => ({ ...f, price: v, priceLabel: label }));
              }} placeholder="e.g. 7500000" style={inputStyle} onFocus={e => e.currentTarget.style.borderColor = '#C9A84C'} onBlur={e => e.currentTarget.style.borderColor = '#E2E6F0'} />
            </div>
            <div style={{ gridColumn: '1/-1' }}>
              <label style={labelStyle}>Location *</label>
              <input required value={form.location} onChange={set('location')} placeholder="e.g. Sector 150, Greater Noida" style={inputStyle} onFocus={e => e.currentTarget.style.borderColor = '#C9A84C'} onBlur={e => e.currentTarget.style.borderColor = '#E2E6F0'} />
            </div>
            <div>
              <label style={labelStyle}>Area (sq ft) *</label>
              <input required type="number" value={form.area || ''} onChange={set('area')} placeholder="1200" style={inputStyle} onFocus={e => e.currentTarget.style.borderColor = '#C9A84C'} onBlur={e => e.currentTarget.style.borderColor = '#E2E6F0'} />
            </div>
            <div>
              <label style={labelStyle}>RERA Number *</label>
              <input required value={form.reraNumber} onChange={set('reraNumber')} placeholder="RERA-UP-GN-001" style={inputStyle} onFocus={e => e.currentTarget.style.borderColor = '#C9A84C'} onBlur={e => e.currentTarget.style.borderColor = '#E2E6F0'} />
            </div>
            <div>
              <label style={labelStyle}>Bedrooms</label>
              <input type="number" min={0} value={form.bedrooms} onChange={set('bedrooms')} style={inputStyle} onFocus={e => e.currentTarget.style.borderColor = '#C9A84C'} onBlur={e => e.currentTarget.style.borderColor = '#E2E6F0'} />
            </div>
            <div>
              <label style={labelStyle}>Bathrooms</label>
              <input type="number" min={0} value={form.bathrooms} onChange={set('bathrooms')} style={inputStyle} onFocus={e => e.currentTarget.style.borderColor = '#C9A84C'} onBlur={e => e.currentTarget.style.borderColor = '#E2E6F0'} />
            </div>
            <div style={{ gridColumn: '1/-1' }}>
              <label style={labelStyle}>Image URL *</label>
              <input required value={form.imageUrl} onChange={set('imageUrl')} placeholder="https://images.unsplash.com/..." style={inputStyle} onFocus={e => e.currentTarget.style.borderColor = '#C9A84C'} onBlur={e => e.currentTarget.style.borderColor = '#E2E6F0'} />
            </div>
            <div style={{ gridColumn: '1/-1' }}>
              <label style={labelStyle}>Description</label>
              <textarea value={form.description} onChange={set('description')} rows={3} placeholder="Property description..." style={{ ...inputStyle, resize: 'vertical' }} onFocus={e => e.currentTarget.style.borderColor = '#C9A84C'} onBlur={e => e.currentTarget.style.borderColor = '#E2E6F0'} />
            </div>
            <div>
              <label style={labelStyle}>Approval Status</label>
              <select value={form.approvalStatus} onChange={set('approvalStatus')} style={{ ...inputStyle, cursor: 'pointer' }}>
                <option value="approved">Approved</option>
                <option value="pending">Pending</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Active Status</label>
              <select value={form.activeStatus} onChange={set('activeStatus')} style={{ ...inputStyle, cursor: 'pointer' }}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <input type="checkbox" id="featured" checked={form.featured} onChange={e => setForm(f => ({ ...f, featured: e.target.checked }))} style={{ width: 18, height: 18, accentColor: '#C9A84C', cursor: 'pointer' }} />
              <label htmlFor="featured" style={{ ...labelStyle, margin: 0, cursor: 'pointer', textTransform: 'none', fontSize: 13 }}>⭐ Mark as Featured</label>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
            <button type="button" onClick={onClose} style={{ flex: 1, padding: '13px', border: '1.5px solid #E2E6F0', borderRadius: 12, fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 14, cursor: 'pointer', background: 'white', color: '#0A1628' }}>Cancel</button>
            <button type="submit" disabled={saving} style={{ flex: 2, padding: '13px', background: 'linear-gradient(135deg,#A8872E,#C9A84C)', border: 'none', borderRadius: 12, fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 14, cursor: 'pointer', color: '#0A1628', opacity: saving ? 0.7 : 1 }}>
              {saving ? 'Saving...' : initial.id ? 'Update Property →' : 'Add Property →'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const APPROVAL_STYLE: Record<string, { bg: string; color: string }> = {
  approved: { bg: 'rgba(16,185,129,0.1)', color: '#10b981' },
  pending: { bg: 'rgba(245,158,11,0.1)', color: '#f59e0b' },
  rejected: { bg: 'rgba(239,68,68,0.1)', color: '#ef4444' },
};

export default function AdminPropertiesPage() {
  const [properties, setProperties] = useState<RBACProperty[]>([]);
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterType, setFilterType] = useState('All');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [editTarget, setEditTarget] = useState<(Omit<RBACProperty, 'id' | 'addedDate'> & { id?: string }) | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const load = () => setProperties(getRBACProperties().sort((a, b) => new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime()));
  useEffect(() => { load(); }, []);

  const filtered = properties.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'All' || p.approvalStatus === filterStatus;
    const matchType = filterType === 'All' || p.type === filterType;
    return matchSearch && matchStatus && matchType;
  });

  const toggleSelect = (id: string) => setSelected(s => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const toggleAll = () => setSelected(selected.size === filtered.length ? new Set() : new Set(filtered.map(p => p.id)));

  const handleDelete = (id: string) => {
    if (!confirm('Delete this property? This cannot be undone.')) return;
    deleteRBACProperty(id);
    setToast({ msg: 'Property deleted', type: 'error' });
    setSelected(s => { const n = new Set(s); n.delete(id); return n; });
    load();
  };

  const handleBulkDelete = () => {
    if (!selected.size || !confirm(`Delete ${selected.size} selected properties?`)) return;
    selected.forEach(id => deleteRBACProperty(id));
    setToast({ msg: `${selected.size} properties deleted`, type: 'error' });
    setSelected(new Set());
    load();
  };

  const handleBulkApprove = () => {
    if (!selected.size) return;
    selected.forEach(id => approveProperty(id));
    setToast({ msg: `${selected.size} properties approved`, type: 'success' });
    setSelected(new Set());
    load();
  };

  const handleSave = (data: Omit<RBACProperty, 'id' | 'addedDate'>) => {
    const user = getLoggedInUser();
    if (editTarget?.id) {
      updateRBACProperty(editTarget.id, data);
      setToast({ msg: 'Property updated!', type: 'success' });
    } else {
      addRBACProperty({ ...data, addedBy: user?.id || 'admin' });
      setToast({ msg: 'Property added!', type: 'success' });
    }
    setEditTarget(null);
    setShowAdd(false);
    load();
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 24 }}>
        <div>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#C9A84C', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Inventory</div>
          <h1 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 28, fontWeight: 800, color: '#0A1628', margin: 0 }}>Properties 🏠</h1>
        </div>
        <button onClick={() => setShowAdd(true)} style={{ padding: '12px 22px', background: 'linear-gradient(135deg,#A8872E,#C9A84C)', border: 'none', borderRadius: 12, fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 14, color: '#0A1628', cursor: 'pointer' }}>
          ＋ Add New Property
        </button>
      </div>

      {/* Filters */}
      <div style={{ background: 'white', borderRadius: 14, padding: '16px 20px', marginBottom: 16, display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', boxShadow: '0 2px 12px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0' }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search..." style={{ flex: '1 1 180px', padding: '10px 14px', border: '1.5px solid #E2E6F0', borderRadius: 8, fontFamily: "'Poppins',sans-serif", fontSize: 13, outline: 'none', color: '#0A1628' }} onFocus={e => e.currentTarget.style.borderColor = '#C9A84C'} onBlur={e => e.currentTarget.style.borderColor = '#E2E6F0'} />
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ padding: '10px 14px', border: '1.5px solid #E2E6F0', borderRadius: 8, fontFamily: "'Poppins',sans-serif", fontSize: 13, outline: 'none', color: '#0A1628', background: 'white', cursor: 'pointer' }}>
          {['All', 'approved', 'pending', 'rejected'].map(s => <option key={s} value={s}>{s === 'All' ? 'All Status' : s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
        </select>
        <select value={filterType} onChange={e => setFilterType(e.target.value)} style={{ padding: '10px 14px', border: '1.5px solid #E2E6F0', borderRadius: 8, fontFamily: "'Poppins',sans-serif", fontSize: 13, outline: 'none', color: '#0A1628', background: 'white', cursor: 'pointer' }}>
          {['All', 'Flat', 'Plot', 'Villa', 'Commercial'].map(t => <option key={t}>{t === 'All' ? 'All Types' : t}</option>)}
        </select>
        <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: '#8A97B0', marginLeft: 'auto' }}>{filtered.length} properties</span>
      </div>

      {/* Bulk Actions */}
      {selected.size > 0 && (
        <div style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.3)', borderRadius: 10, padding: '12px 18px', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 700, color: '#0A1628' }}>{selected.size} selected</span>
          <button onClick={handleBulkApprove} style={{ padding: '7px 16px', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: 8, fontFamily: "'Poppins',sans-serif", fontSize: 12, fontWeight: 700, color: '#10b981', cursor: 'pointer' }}>✅ Approve Selected</button>
          <button onClick={handleBulkDelete} style={{ padding: '7px 16px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: 8, fontFamily: "'Poppins',sans-serif", fontSize: 12, fontWeight: 700, color: '#ef4444', cursor: 'pointer' }}>🗑️ Delete Selected</button>
          <button onClick={() => setSelected(new Set())} style={{ padding: '7px 16px', background: 'white', border: '1px solid #E2E6F0', borderRadius: 8, fontFamily: "'Poppins',sans-serif", fontSize: 12, fontWeight: 600, color: '#4A5568', cursor: 'pointer' }}>Clear</button>
        </div>
      )}

      {/* Table */}
      <div style={{ background: 'white', borderRadius: 18, boxShadow: '0 2px 12px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead style={{ background: '#F8F9FC' }}>
              <tr>
                <th style={{ padding: '14px 16px', textAlign: 'left', borderBottom: '1px solid #E2E6F0' }}>
                  <input type="checkbox" checked={selected.size === filtered.length && filtered.length > 0} onChange={toggleAll} style={{ accentColor: '#C9A84C', width: 16, height: 16 }} />
                </th>
                {['Property', 'Type', 'Price', 'Location', 'Approval', 'Status', 'Actions'].map(h => (
                  <th key={h} style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, color: '#0A1628', padding: '14px 16px', textAlign: 'left', fontSize: 12, borderBottom: '1px solid #E2E6F0', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => {
                const as = APPROVAL_STYLE[p.approvalStatus] || APPROVAL_STYLE.approved;
                return (
                  <tr key={p.id} style={{ borderBottom: '1px solid #F1F3F8' }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#FAFBFE')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                    <td style={{ padding: '12px 16px' }}>
                      <input type="checkbox" checked={selected.has(p.id)} onChange={() => toggleSelect(p.id)} style={{ accentColor: '#C9A84C', width: 16, height: 16 }} />
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <img src={p.imageUrl} alt={p.title} style={{ width: 44, height: 36, objectFit: 'cover', borderRadius: 6, flexShrink: 0 }} />
                        <div>
                          <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, color: '#0A1628', fontSize: 13, maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.title}</div>
                          {p.featured && <span style={{ fontSize: 10, color: '#C9A84C', fontWeight: 700 }}>⭐ Featured</span>}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{ padding: '3px 10px', background: 'rgba(201,168,76,0.1)', color: '#8B6F47', borderRadius: 100, fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700 }}>{p.type}</span>
                    </td>
                    <td style={{ padding: '12px 16px', fontFamily: "'Poppins',sans-serif", fontWeight: 700, color: '#C9A84C', whiteSpace: 'nowrap' }}>{p.priceLabel}</td>
                    <td style={{ padding: '12px 16px', fontFamily: "'Poppins',sans-serif", color: '#4A5568', maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.location}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{ padding: '3px 10px', background: as.bg, color: as.color, borderRadius: 100, fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, textTransform: 'capitalize' }}>{p.approvalStatus}</span>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{ padding: '3px 10px', background: p.activeStatus === 'active' ? 'rgba(16,185,129,0.1)' : 'rgba(107,114,128,0.1)', color: p.activeStatus === 'active' ? '#10b981' : '#6b7280', borderRadius: 100, fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700 }}>{p.activeStatus}</span>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        {p.approvalStatus === 'pending' && (
                          <button onClick={() => { approveProperty(p.id); setToast({ msg: 'Approved!', type: 'success' }); load(); }} style={{ padding: '6px 12px', background: 'rgba(16,185,129,0.1)', border: 'none', borderRadius: 7, fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#10b981', cursor: 'pointer' }}>✅</button>
                        )}
                        <button onClick={() => setEditTarget({ ...p })} style={{ padding: '6px 12px', background: 'rgba(59,130,246,0.1)', border: 'none', borderRadius: 7, fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#3b82f6', cursor: 'pointer' }}>✏️</button>
                        <button onClick={() => handleDelete(p.id)} style={{ padding: '6px 12px', background: 'rgba(239,68,68,0.08)', border: 'none', borderRadius: 7, fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#ef4444', cursor: 'pointer' }}>🗑️</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && <div style={{ textAlign: 'center', padding: 48, fontFamily: "'Poppins',sans-serif", color: '#8A97B0' }}>No properties found</div>}
        </div>
      </div>

      {(showAdd || editTarget) && (
        <PropertyModal
          initial={editTarget || { ...EMPTY }}
          onClose={() => { setShowAdd(false); setEditTarget(null); }}
          onSave={handleSave}
        />
      )}
      {toast && <Toast msg={toast.msg} type={toast.type} onDone={() => setToast(null)} />}
    </div>
  );
}
