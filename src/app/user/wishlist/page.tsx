'use client';
import { useEffect, useState } from 'react';
import { getLoggedInUser, getWishlist, toggleWishlist, getRBACPropertyById, RBACProperty, RBACUser } from '@/lib/rbac';

function Toast({ msg, onDone }: { msg: string; onDone: () => void }) {
  useEffect(() => { const t = setTimeout(onDone, 2500); return () => clearTimeout(t); }, [onDone]);
  return <div style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 9999, padding: '14px 22px', borderRadius: 12, background: '#0f7b4a', color: 'white', fontFamily: "'Poppins',sans-serif", fontSize: 14, fontWeight: 600, boxShadow: '0 8px 32px rgba(0,0,0,0.25)' }}>✅ {msg}</div>;
}

export default function WishlistPage() {
  const [user, setUser] = useState<RBACUser | null>(null);
  const [wishlistedProps, setWishlistedProps] = useState<RBACProperty[]>([]);
  const [toast, setToast] = useState('');

  const load = () => {
    const u = getLoggedInUser();
    if (!u) return;
    setUser(u);
    const ids = getWishlist(u.id);
    const props = ids.map(id => getRBACPropertyById(id)).filter(Boolean) as RBACProperty[];
    setWishlistedProps(props);
  };

  useEffect(() => { load(); }, []);

  const handleRemove = (propertyId: string) => {
    if (!user) return;
    toggleWishlist(user.id, propertyId);
    setToast('Removed from wishlist');
    load();
  };

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#C9A84C', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Saved Properties</div>
        <h1 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 28, fontWeight: 800, color: '#0A1628', margin: 0 }}>My Wishlist ❤️</h1>
        <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: '#8A97B0', marginTop: 6 }}>{wishlistedProps.length} saved {wishlistedProps.length === 1 ? 'property' : 'properties'}</p>
      </div>

      {wishlistedProps.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '80px 20px', background: 'white', borderRadius: 20, boxShadow: '0 4px 24px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0' }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>💔</div>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 22, color: '#0A1628', marginBottom: 8 }}>Your wishlist is empty</div>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: '#8A97B0', marginBottom: 24 }}>Save properties you like by clicking the heart button</div>
          <a href="/user/dashboard" style={{ display: 'inline-block', padding: '12px 28px', background: 'linear-gradient(135deg,#A8872E,#C9A84C)', borderRadius: 12, fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 14, color: '#0A1628', textDecoration: 'none' }}>Browse Properties →</a>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
          {wishlistedProps.map(p => (
            <div key={p.id} style={{ background: 'white', borderRadius: 18, overflow: 'hidden', boxShadow: '0 4px 24px rgba(10,22,40,0.08)', border: '1px solid #E2E6F0', transition: 'all 0.3s' }}
              onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-5px)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}>
              <div style={{ position: 'relative', height: 190, overflow: 'hidden' }}>
                <img src={p.imageUrl} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <span style={{ position: 'absolute', top: 12, left: 12, padding: '4px 10px', background: '#0A1628', borderRadius: 100, color: '#C9A84C', fontSize: 11, fontWeight: 700, fontFamily: "'Poppins',sans-serif" }}>{p.type}</span>
                {p.featured && <span style={{ position: 'absolute', top: 12, left: 72, padding: '4px 10px', background: 'linear-gradient(135deg,#A8872E,#C9A84C)', borderRadius: 100, color: '#0A1628', fontSize: 11, fontWeight: 700, fontFamily: "'Poppins',sans-serif" }}>★ Featured</span>}
              </div>
              <div style={{ padding: '18px' }}>
                <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 15, color: '#0A1628', marginBottom: 4 }}>{p.title}</div>
                <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, color: '#8A97B0', marginBottom: 10 }}>📍 {p.location}</div>
                <div style={{ display: 'flex', gap: 14, marginBottom: 12 }}>
                  {p.bedrooms > 0 && <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, color: '#4A5568' }}>🛏 {p.bedrooms} BHK</span>}
                  <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, color: '#4A5568' }}>📐 {p.area} sq ft</span>
                </div>
                <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: 20, color: '#C9A84C', marginBottom: 14 }}>{p.priceLabel}</div>
                <button onClick={() => handleRemove(p.id)} style={{ width: '100%', padding: '11px', background: 'rgba(239,68,68,0.08)', border: '1.5px solid rgba(239,68,68,0.3)', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600, color: '#ef4444', cursor: 'pointer', transition: 'all 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(239,68,68,0.15)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'rgba(239,68,68,0.08)')}>
                  🗑️ Remove from Wishlist
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      {toast && <Toast msg={toast} onDone={() => setToast('')} />}
    </div>
  );
}
