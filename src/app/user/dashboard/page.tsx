'use client';
import { useEffect, useState } from 'react';
import { getLoggedInUser, getApprovedProperties, toggleWishlist, isInWishlist, getWishlist, addInquiry, addVisit, RBACProperty, RBACUser } from '@/lib/rbac';

const TYPES = ['All', 'Flat', 'Plot', 'Villa', 'Commercial'];

function Toast({ msg, type, onDone }: { msg: string; type: 'success' | 'error'; onDone: () => void }) {
  useEffect(() => { const t = setTimeout(onDone, 3000); return () => clearTimeout(t); }, [onDone]);
  return (
    <div style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 9999, padding: '14px 22px', borderRadius: 12, background: type === 'success' ? '#0f7b4a' : '#c0392b', color: 'white', fontFamily: "'Poppins',sans-serif", fontSize: 14, fontWeight: 600, boxShadow: '0 8px 32px rgba(0,0,0,0.25)', display: 'flex', alignItems: 'center', gap: 10, animation: 'fadeUp 0.3s ease' }}>
      {type === 'success' ? '✅' : '❌'} {msg}
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  );
}

function InquiryModal({ property, user, onClose, onSent }: { property: RBACProperty; user: RBACUser; onClose: () => void; onSent: () => void }) {
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const handleSend = () => {
    if (!msg.trim()) return;
    setLoading(true);
    setTimeout(() => {
      addInquiry({ userId: user.id, userName: user.name, userEmail: user.email, userPhone: user.phone, propertyId: property.id, propertyTitle: property.title, message: msg.trim() });
      setLoading(false);
      onSent();
      onClose();
    }, 800);
  };
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(6,14,28,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }} onClick={onClose}>
      <div style={{ background: 'white', borderRadius: 20, padding: 32, width: '100%', maxWidth: 480, boxShadow: '0 24px 80px rgba(0,0,0,0.3)' }} onClick={e => e.stopPropagation()}>
        <h3 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 18, fontWeight: 700, color: '#0A1628', marginBottom: 6 }}>Send Inquiry</h3>
        <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: '#8A97B0', marginBottom: 20 }}>Re: {property.title}</p>
        <textarea value={msg} onChange={e => setMsg(e.target.value)} rows={4} placeholder="Your message to the agent..." style={{ width: '100%', padding: '12px 16px', border: '1.5px solid #E2E6F0', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontSize: 14, resize: 'vertical', outline: 'none', boxSizing: 'border-box', color: '#0A1628' }} onFocus={e => e.currentTarget.style.borderColor = '#C9A84C'} onBlur={e => e.currentTarget.style.borderColor = '#E2E6F0'} />
        <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
          <button onClick={onClose} style={{ flex: 1, padding: '12px', border: '1.5px solid #E2E6F0', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 14, cursor: 'pointer', background: 'white', color: '#0A1628' }}>Cancel</button>
          <button onClick={handleSend} disabled={loading || !msg.trim()} style={{ flex: 2, padding: '12px', background: 'linear-gradient(135deg,#A8872E,#C9A84C)', border: 'none', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 14, cursor: 'pointer', color: '#0A1628', opacity: (!msg.trim() || loading) ? 0.6 : 1 }}>
            {loading ? 'Sending...' : 'Send Inquiry →'}
          </button>
        </div>
      </div>
    </div>
  );
}

function VisitModal({ property, user, onClose, onBooked }: { property: RBACProperty; user: RBACUser; onClose: () => void; onBooked: () => void }) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('10:00');
  const [loading, setLoading] = useState(false);
  const today = new Date().toISOString().split('T')[0];
  const handleBook = () => {
    if (!date || !time) return;
    setLoading(true);
    setTimeout(() => {
      addVisit({ userId: user.id, propertyId: property.id, propertyTitle: property.title, propertyLocation: property.location, date, time });
      setLoading(false);
      onBooked();
      onClose();
    }, 800);
  };
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(6,14,28,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }} onClick={onClose}>
      <div style={{ background: 'white', borderRadius: 20, padding: 32, width: '100%', maxWidth: 440, boxShadow: '0 24px 80px rgba(0,0,0,0.3)' }} onClick={e => e.stopPropagation()}>
        <h3 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 18, fontWeight: 700, color: '#0A1628', marginBottom: 6 }}>Schedule a Visit</h3>
        <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: '#8A97B0', marginBottom: 24 }}>{property.title}</p>
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontFamily: "'Poppins',sans-serif", fontSize: 12, fontWeight: 700, color: '#4A5568', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Visit Date</label>
          <input type="date" min={today} value={date} onChange={e => setDate(e.target.value)} style={{ width: '100%', padding: '12px 16px', border: '1.5px solid #E2E6F0', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontSize: 14, outline: 'none', color: '#0A1628', boxSizing: 'border-box' }} onFocus={e => e.currentTarget.style.borderColor = '#C9A84C'} onBlur={e => e.currentTarget.style.borderColor = '#E2E6F0'} />
        </div>
        <div style={{ marginBottom: 24 }}>
          <label style={{ display: 'block', fontFamily: "'Poppins',sans-serif", fontSize: 12, fontWeight: 700, color: '#4A5568', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Preferred Time</label>
          <select value={time} onChange={e => setTime(e.target.value)} style={{ width: '100%', padding: '12px 16px', border: '1.5px solid #E2E6F0', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontSize: 14, outline: 'none', color: '#0A1628', boxSizing: 'border-box', background: 'white' }}>
            {['09:00','10:00','11:00','12:00','14:00','15:00','16:00','17:00'].map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={onClose} style={{ flex: 1, padding: '12px', border: '1.5px solid #E2E6F0', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 14, cursor: 'pointer', background: 'white', color: '#0A1628' }}>Cancel</button>
          <button onClick={handleBook} disabled={loading || !date} style={{ flex: 2, padding: '12px', background: 'linear-gradient(135deg,#A8872E,#C9A84C)', border: 'none', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 14, cursor: 'pointer', color: '#0A1628', opacity: (!date || loading) ? 0.6 : 1 }}>
            {loading ? 'Booking...' : 'Confirm Visit →'}
          </button>
        </div>
      </div>
    </div>
  );
}

function PropertyCard({ property, user, onWishlistChange }: { property: RBACProperty; user: RBACUser; onWishlistChange: () => void }) {
  const [wishlisted, setWishlisted] = useState(false);
  const [showInquiry, setShowInquiry] = useState(false);
  const [showVisit, setShowVisit] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => { setWishlisted(isInWishlist(user.id, property.id)); }, [user.id, property.id]);

  const handleWishlist = () => {
    const added = toggleWishlist(user.id, property.id);
    setWishlisted(added);
    setToast({ msg: added ? 'Added to wishlist!' : 'Removed from wishlist', type: 'success' });
    onWishlistChange();
  };

  return (
    <>
      <div style={{ background: 'white', borderRadius: 18, overflow: 'hidden', boxShadow: '0 4px 24px rgba(10,22,40,0.08)', border: '1px solid #E2E6F0', transition: 'all 0.3s', display: 'flex', flexDirection: 'column' }}
        onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-6px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 20px 60px rgba(10,22,40,0.16)'; }}
        onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 24px rgba(10,22,40,0.08)'; }}>
        {/* Image */}
        <div style={{ position: 'relative', overflow: 'hidden', height: 200 }}>
          <img src={property.imageUrl} alt={property.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.07)')} onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')} />
          {/* Badges */}
          <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <span style={{ padding: '4px 10px', background: '#0A1628', borderRadius: 100, color: '#C9A84C', fontSize: 11, fontWeight: 700, fontFamily: "'Poppins',sans-serif" }}>{property.type}</span>
            {property.featured && <span style={{ padding: '4px 10px', background: 'linear-gradient(135deg,#A8872E,#C9A84C)', borderRadius: 100, color: '#0A1628', fontSize: 11, fontWeight: 700, fontFamily: "'Poppins',sans-serif" }}>★ Featured</span>}
          </div>
          {/* RERA badge */}
          <span style={{ position: 'absolute', bottom: 12, left: 12, padding: '3px 8px', background: 'rgba(16,185,129,0.9)', borderRadius: 6, color: 'white', fontSize: 10, fontWeight: 700, fontFamily: "'Poppins',sans-serif" }}>RERA ✓</span>
          {/* Wishlist btn */}
          <button onClick={handleWishlist} style={{ position: 'absolute', top: 12, right: 12, width: 36, height: 36, borderRadius: '50%', background: 'white', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, boxShadow: '0 2px 12px rgba(0,0,0,0.2)', transition: 'transform 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.15)')} onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}>
            {wishlisted ? '❤️' : '🤍'}
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: '18px 18px', flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 15, color: '#0A1628', marginBottom: 4, lineHeight: 1.4 }}>{property.title}</div>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, color: '#8A97B0', marginBottom: 12 }}>📍 {property.location}</div>

          <div style={{ display: 'flex', gap: 16, marginBottom: 14 }}>
            {property.bedrooms > 0 && <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, color: '#4A5568' }}>🛏 {property.bedrooms} BHK</span>}
            <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, color: '#4A5568' }}>📐 {property.area} {property.type === 'Plot' ? 'sq yd' : 'sq ft'}</span>
            {property.bathrooms > 0 && <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, color: '#4A5568' }}>🚿 {property.bathrooms}</span>}
          </div>

          <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: 20, color: '#C9A84C', marginBottom: 14 }}>{property.priceLabel}</div>

          {/* RERA */}
          <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 10, color: '#8A97B0', marginBottom: 14 }}>RERA: {property.reraNumber}</div>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
            <button onClick={() => setShowVisit(true)} style={{ flex: 1, padding: '10px', background: '#0A1628', border: 'none', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontSize: 12, fontWeight: 600, color: 'white', cursor: 'pointer', transition: 'all 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.background = '#1A3358')} onMouseLeave={e => (e.currentTarget.style.background = '#0A1628')}>
              📅 Visit
            </button>
            <button onClick={() => setShowInquiry(true)} style={{ flex: 1, padding: '10px', background: 'linear-gradient(135deg,#A8872E,#C9A84C)', border: 'none', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontSize: 12, fontWeight: 700, color: '#0A1628', cursor: 'pointer', transition: 'all 0.2s' }}>
              💬 Inquire
            </button>
          </div>
        </div>
      </div>

      {showInquiry && <InquiryModal property={property} user={user} onClose={() => setShowInquiry(false)} onSent={() => setToast({ msg: 'Inquiry sent successfully!', type: 'success' })} />}
      {showVisit && <VisitModal property={property} user={user} onClose={() => setShowVisit(false)} onBooked={() => setToast({ msg: 'Visit scheduled!', type: 'success' })} />}
      {toast && <Toast msg={toast.msg} type={toast.type} onDone={() => setToast(null)} />}
    </>
  );
}

export default function UserDashboard() {
  const [user, setUser] = useState<RBACUser | null>(null);
  const [properties, setProperties] = useState<RBACProperty[]>([]);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [priceFilter, setPriceFilter] = useState('All');
  const [wishlistCount, setWishlistCount] = useState(0);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    const u = getLoggedInUser();
    if (u) { setUser(u); }
    setProperties(getApprovedProperties());
  }, []);

  useEffect(() => {
    if (!user) return;
    setWishlistCount(getWishlist(user.id).length);
  }, [user, refresh]);

  const filtered = properties.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === 'All' || p.type === typeFilter;
    const matchPrice = priceFilter === 'All'
      || (priceFilter === 'Under 50L' && p.price < 5000000)
      || (priceFilter === '50L–1Cr' && p.price >= 5000000 && p.price < 10000000)
      || (priceFilter === '1Cr–2Cr' && p.price >= 10000000 && p.price < 20000000)
      || (priceFilter === 'Above 2Cr' && p.price >= 20000000);
    return matchSearch && matchType && matchPrice;
  });

  if (!user) return null;

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#C9A84C', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Welcome back 👋</div>
        <h1 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 28, fontWeight: 800, color: '#0A1628', margin: 0 }}>Find Your Dream Property</h1>
        <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: '#8A97B0', marginTop: 6 }}>{filtered.length} approved properties available</p>
      </div>

      {/* Filters */}
      <div style={{ background: 'white', borderRadius: 16, padding: '20px 24px', marginBottom: 28, boxShadow: '0 2px 12px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0', display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search by name or location..." style={{ flex: '1 1 220px', padding: '11px 16px', border: '1.5px solid #E2E6F0', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontSize: 14, outline: 'none', color: '#0A1628' }} onFocus={e => e.currentTarget.style.borderColor = '#C9A84C'} onBlur={e => e.currentTarget.style.borderColor = '#E2E6F0'} />
        <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} style={{ padding: '11px 16px', border: '1.5px solid #E2E6F0', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontSize: 14, outline: 'none', color: '#0A1628', background: 'white', cursor: 'pointer' }}>
          {TYPES.map(t => <option key={t}>{t}</option>)}
        </select>
        <select value={priceFilter} onChange={e => setPriceFilter(e.target.value)} style={{ padding: '11px 16px', border: '1.5px solid #E2E6F0', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontSize: 14, outline: 'none', color: '#0A1628', background: 'white', cursor: 'pointer' }}>
          {['All', 'Under 50L', '50L–1Cr', '1Cr–2Cr', 'Above 2Cr'].map(p => <option key={p}>{p}</option>)}
        </select>
        {(search || typeFilter !== 'All' || priceFilter !== 'All') && (
          <button onClick={() => { setSearch(''); setTypeFilter('All'); setPriceFilter('All'); }} style={{ padding: '10px 16px', background: '#F1F3F8', border: 'none', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600, cursor: 'pointer', color: '#4A5568' }}>✕ Clear</button>
        )}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🏚️</div>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 20, color: '#0A1628', marginBottom: 8 }}>No properties found</div>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: '#8A97B0' }}>Try adjusting your search filters</div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
          {filtered.map(p => (
            <PropertyCard key={p.id} property={p} user={user} onWishlistChange={() => setRefresh(r => r + 1)} />
          ))}
        </div>
      )}
    </div>
  );
}
