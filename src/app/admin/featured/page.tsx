'use client';
import { useEffect, useState } from 'react';
import { getRBACProperties, updateRBACProperty, getSettings, saveSettings, RBACProperty, SiteSettings } from '@/lib/rbac';

function Toast({ msg, type, onDone }: { msg: string; type: 'success' | 'error'; onDone: () => void }) {
  useEffect(() => { const t = setTimeout(onDone, 3000); return () => clearTimeout(t); }, [onDone]);
  return <div style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 9999, padding: '14px 22px', borderRadius: 12, background: type === 'success' ? '#0f7b4a' : '#c0392b', color: 'white', fontFamily: "'Poppins',sans-serif", fontSize: 14, fontWeight: 600, boxShadow: '0 8px 32px rgba(0,0,0,0.25)' }}>{type === 'success' ? '✅' : '❌'} {msg}</div>;
}

export default function FeaturedPage() {
  const [properties, setProperties] = useState<RBACProperty[]>([]);
  const [settings, setSettings] = useState<SiteSettings>({ companyName: '', phone: '', email: '', whatsapp: '', heroHeadline: '', heroSubheadline: '', heroCTA: '' });
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);
  const [savingBanner, setSavingBanner] = useState(false);

  useEffect(() => {
    setProperties(getRBACProperties().filter(p => p.approvalStatus === 'approved'));
    setSettings(getSettings());
  }, []);

  const toggleFeatured = (p: RBACProperty) => {
    const updated = updateRBACProperty(p.id, { featured: !p.featured });
    if (updated) {
      setProperties(prev => prev.map(prop => prop.id === p.id ? { ...prop, featured: !prop.featured } : prop));
      setToast({ msg: updated.featured ? 'Added to featured!' : 'Removed from featured', type: 'success' });
    }
  };

  const handleSaveBanner = (e: React.FormEvent) => {
    e.preventDefault();
    setSavingBanner(true);
    setTimeout(() => {
      saveSettings(settings);
      setSavingBanner(false);
      setToast({ msg: 'Banner settings saved!', type: 'success' });
    }, 600);
  };

  const featured = properties.filter(p => p.featured);
  const others = properties.filter(p => !p.featured);

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#C9A84C', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Promotion</div>
        <h1 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 28, fontWeight: 800, color: '#0A1628', margin: 0 }}>Featured & Banner ⭐</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 24, alignItems: 'start' }}>
        {/* Featured Properties */}
        <div>
          {/* Currently Featured */}
          <div style={{ background: 'white', borderRadius: 18, padding: 24, boxShadow: '0 2px 12px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0', marginBottom: 24 }}>
            <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 16, fontWeight: 700, color: '#0A1628', marginBottom: 16 }}>⭐ Featured Properties ({featured.length})</h2>
            {featured.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 32, color: '#8A97B0', fontFamily: "'Poppins',sans-serif" }}>No featured properties. Toggle below to feature a property.</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {featured.map(p => (
                  <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px', background: 'rgba(201,168,76,0.06)', borderRadius: 12, border: '1px solid rgba(201,168,76,0.2)' }}>
                    <img src={p.imageUrl} alt={p.title} style={{ width: 60, height: 48, objectFit: 'cover', borderRadius: 8, flexShrink: 0 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 13, color: '#0A1628', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.title}</div>
                      <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, color: '#C9A84C', fontWeight: 600 }}>{p.priceLabel} · {p.type}</div>
                    </div>
                    <button onClick={() => toggleFeatured(p)} style={{ padding: '7px 14px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: 8, fontFamily: "'Poppins',sans-serif", fontSize: 12, fontWeight: 700, color: '#ef4444', cursor: 'pointer', whiteSpace: 'nowrap' }}>Remove ✕</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Add to featured */}
          <div style={{ background: 'white', borderRadius: 18, padding: 24, boxShadow: '0 2px 12px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0' }}>
            <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 16, fontWeight: 700, color: '#0A1628', marginBottom: 16 }}>Available Properties ({others.length})</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {others.map(p => (
                <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px', background: '#F8F9FC', borderRadius: 12, border: '1px solid #E2E6F0' }}>
                  <img src={p.imageUrl} alt={p.title} style={{ width: 60, height: 48, objectFit: 'cover', borderRadius: 8, flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 13, color: '#0A1628', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.title}</div>
                    <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, color: '#8A97B0' }}>{p.priceLabel} · {p.type}</div>
                  </div>
                  <button onClick={() => toggleFeatured(p)} style={{ padding: '7px 14px', background: 'linear-gradient(135deg,#A8872E,#C9A84C)', border: 'none', borderRadius: 8, fontFamily: "'Poppins',sans-serif", fontSize: 12, fontWeight: 700, color: '#0A1628', cursor: 'pointer', whiteSpace: 'nowrap' }}>+ Feature</button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Banner Settings */}
        <div style={{ background: 'white', borderRadius: 18, padding: 24, boxShadow: '0 2px 12px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0', position: 'sticky', top: 80 }}>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 16, fontWeight: 700, color: '#0A1628', marginBottom: 20 }}>🎨 Hero Banner Text</h2>
          <form onSubmit={handleSaveBanner}>
            {[
              { label: 'Headline', key: 'heroHeadline', placeholder: 'Find Your Dream Home...' },
              { label: 'Sub-headline', key: 'heroSubheadline', placeholder: 'Trusted real estate partner...' },
              { label: 'CTA Button Text', key: 'heroCTA', placeholder: 'Explore Properties' },
            ].map(({ label, key, placeholder }) => (
              <div key={key} style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#4A5568', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>{label}</label>
                <input value={settings[key as keyof SiteSettings]} onChange={e => setSettings(s => ({ ...s, [key]: e.target.value }))} placeholder={placeholder}
                  style={{ width: '100%', padding: '11px 14px', border: '1.5px solid #E2E6F0', borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontSize: 13, outline: 'none', color: '#0A1628', boxSizing: 'border-box' }}
                  onFocus={e => e.currentTarget.style.borderColor = '#C9A84C'} onBlur={e => e.currentTarget.style.borderColor = '#E2E6F0'} />
              </div>
            ))}
            <button type="submit" disabled={savingBanner} style={{ width: '100%', padding: '13px', background: 'linear-gradient(135deg,#A8872E,#C9A84C)', border: 'none', borderRadius: 12, fontFamily: "'Poppins',sans-serif", fontSize: 14, fontWeight: 700, color: '#0A1628', cursor: 'pointer', opacity: savingBanner ? 0.7 : 1, marginTop: 4 }}>
              {savingBanner ? 'Saving...' : 'Save Banner Settings →'}
            </button>
          </form>
        </div>
      </div>
      {toast && <Toast msg={toast.msg} type={toast.type} onDone={() => setToast(null)} />}
    </div>
  );
}
