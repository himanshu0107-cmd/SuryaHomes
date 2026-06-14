'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiChevronLeft, FiPhone, FiCheck } from 'react-icons/fi';
import { IoBedOutline, IoWaterOutline, IoExpandOutline } from 'react-icons/io5';
import { MarketplaceListing } from '@/data/listings';

interface Props {
  listing: MarketplaceListing;
  onBack: () => void;
  isDark: boolean;
}

export default function MarketplaceListingDetail({ listing: l, onBack, isDark }: Props) {
  const [imgIdx, setImgIdx] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      style={{ minHeight: '100vh', background: isDark ? '#070f1e' : '#F8F9FC', paddingTop: '88px', paddingBottom: 80 }}>
      
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
        <button onClick={onBack}
          style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 18px', borderRadius: 10, border: '1.5px solid #E2E6F0', background: 'white', color: '#4A5568', fontSize: 14, fontWeight: 600, cursor: 'pointer', marginBottom: 32, fontFamily: "'Poppins',sans-serif" }}>
          <FiChevronLeft size={18} /> Back to Listings
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 32 }}>
          {/* Gallery */}
          <div style={{ borderRadius: 20, overflow: 'hidden', aspectRatio: '16/8', background: '#0A1628' }}>
            <img src={l.gallery[imgIdx] || l.image} alt={l.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>

          {/* Details */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 28 }}>
            <div style={{ background: 'white', borderRadius: 20, padding: 32, boxShadow: '0 4px 24px rgba(0,0,0,0.07)' }}>
              <div style={{ marginBottom: 20 }}>
                {l.badge && (
                  <span style={{ padding: '4px 12px', borderRadius: 100, background: 'linear-gradient(135deg,#A8872E,#C9A84C)', color: '#0A1628', fontSize: 11, fontWeight: 700, display: 'inline-block', marginBottom: 10 }}>
                    {l.badge}
                  </span>
                )}
                <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: 28, color: '#0A1628', marginBottom: 8 }}>{l.title}</h1>
                <div style={{ fontSize: 32, fontWeight: 800, color: '#C9A84C' }}>{l.price}</div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, padding: 20, background: '#F8F9FC', borderRadius: 14, marginBottom: 24 }}>
                {l.bedrooms > 0 && (
                  <div style={{ textAlign: 'center' }}>
                    <IoBedOutline size={20} style={{ color: '#C9A84C', margin: '0 auto 6px' }} />
                    <div style={{ fontWeight: 700, fontSize: 18, color: '#0A1628' }}>{l.bedrooms}</div>
                    <div style={{ fontSize: 11, color: '#8A97B0', textTransform: 'uppercase' }}>Bedrooms</div>
                  </div>
                )}
                {l.bathrooms > 0 && (
                  <div style={{ textAlign: 'center' }}>
                    <IoWaterOutline size={20} style={{ color: '#C9A84C', margin: '0 auto 6px' }} />
                    <div style={{ fontWeight: 700, fontSize: 18, color: '#0A1628' }}>{l.bathrooms}</div>
                    <div style={{ fontSize: 11, color: '#8A97B0', textTransform: 'uppercase' }}>Bathrooms</div>
                  </div>
                )}
                <div style={{ textAlign: 'center' }}>
                  <IoExpandOutline size={20} style={{ color: '#C9A84C', margin: '0 auto 6px' }} />
                  <div style={{ fontWeight: 700, fontSize: 18, color: '#0A1628' }}>{l.area.toLocaleString()}</div>
                  <div style={{ fontSize: 11, color: '#8A97B0', textTransform: 'uppercase' }}>{l.category === 'Plot' ? 'Sq Yards' : 'Sq Feet'}</div>
                </div>
              </div>

              <div style={{ marginBottom: 24 }}>
                <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 10 }}>Description</h3>
                <p style={{ color: '#4A5568', fontSize: 14, lineHeight: 1.8 }}>{l.description}</p>
              </div>

              <div style={{ marginBottom: 24 }}>
                <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 14 }}>Amenities</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {l.amenities.map(a => (
                    <div key={a} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px', background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 100, fontSize: 12, fontWeight: 600 }}>
                      <FiCheck size={12} style={{ color: '#C9A84C' }} /> {a}
                    </div>
                  ))}
                </div>
              </div>

              {/* YouTube Video Link */}
              {l.youtubeUrl && (
                <div style={{ marginTop: 28 }}>
                  <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 14 }}>Property Video Tour</h3>
                  <a
                    href={l.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 12,
                      padding: '16px 24px',
                      borderRadius: 12,
                      background: 'linear-gradient(135deg, #FF0000, #CC0000)',
                      color: 'white',
                      textDecoration: 'none',
                      fontFamily: "'Poppins',sans-serif",
                      fontWeight: 700,
                      fontSize: 15,
                      boxShadow: '0 4px 20px rgba(255,0,0,0.3)',
                      transition: 'all 0.3s',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 6px 28px rgba(255,0,0,0.4)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 4px 20px rgba(255,0,0,0.3)';
                    }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                    Watch Property Video on YouTube
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                      <polyline points="15 3 21 3 21 9"/>
                      <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                  </a>
                </div>
              )}
            </div>

            {/* Contact */}
            <div>
              <div style={{ background: 'white', borderRadius: 20, padding: 24, boxShadow: '0 4px 24px rgba(0,0,0,0.07)', marginBottom: 20 }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: '#8A97B0', textTransform: 'uppercase', marginBottom: 16 }}>Listed By</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
                  <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'linear-gradient(135deg,#A8872E,#C9A84C)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ color: '#0A1628', fontWeight: 800, fontSize: 20 }}>{l.postedBy.charAt(0)}</span>
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 16 }}>{l.postedBy}</div>
                    <div style={{ fontSize: 12, color: '#8A97B0' }}>{l.postedByRole}</div>
                  </div>
                </div>
                <a href={`tel:${l.postedByPhone}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, width: '100%', padding: '12px', borderRadius: 10, background: 'linear-gradient(135deg,#A8872E,#C9A84C)', color: '#0A1628', fontWeight: 700, textDecoration: 'none' }}>
                  <FiPhone size={14} /> Call {l.postedByPhone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
