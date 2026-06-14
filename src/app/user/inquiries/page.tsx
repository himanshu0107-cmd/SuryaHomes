'use client';
import { useEffect, useState } from 'react';
import { getLoggedInUser, getUserInquiries, RBACInquiry, RBACUser } from '@/lib/rbac';

const STATUS_COLORS: Record<string, { bg: string; color: string }> = {
  New: { bg: 'rgba(59,130,246,0.1)', color: '#3b82f6' },
  Replied: { bg: 'rgba(16,185,129,0.1)', color: '#10b981' },
  Closed: { bg: 'rgba(107,114,128,0.1)', color: '#6b7280' },
};

export default function MyInquiriesPage() {
  const [user, setUser] = useState<RBACUser | null>(null);
  const [inquiries, setInquiries] = useState<RBACInquiry[]>([]);

  useEffect(() => {
    const u = getLoggedInUser();
    if (!u) return;
    setUser(u);
    setInquiries(getUserInquiries(u.id).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  }, []);

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#C9A84C', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Submitted Inquiries</div>
        <h1 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 28, fontWeight: 800, color: '#0A1628', margin: 0 }}>My Inquiries 💬</h1>
        <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: '#8A97B0', marginTop: 6 }}>{inquiries.length} total {inquiries.length === 1 ? 'inquiry' : 'inquiries'}</p>
      </div>

      {inquiries.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '80px 20px', background: 'white', borderRadius: 20, boxShadow: '0 4px 24px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0' }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>💬</div>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 22, color: '#0A1628', marginBottom: 8 }}>No inquiries yet</div>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: '#8A97B0', marginBottom: 24 }}>Find a property you like and send an inquiry</div>
          <a href="/user/dashboard" style={{ display: 'inline-block', padding: '12px 28px', background: 'linear-gradient(135deg,#A8872E,#C9A84C)', borderRadius: 12, fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 14, color: '#0A1628', textDecoration: 'none' }}>Browse Properties →</a>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {inquiries.map(inq => {
            const sc = STATUS_COLORS[inq.status] || STATUS_COLORS.New;
            return (
              <div key={inq.id} style={{ background: 'white', borderRadius: 16, padding: '24px', boxShadow: '0 2px 12px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
                  <div>
                    <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 15, color: '#0A1628', marginBottom: 4 }}>🏠 {inq.propertyTitle}</div>
                    <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, color: '#8A97B0' }}>Submitted: {new Date(inq.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                  </div>
                  <span style={{ padding: '5px 14px', background: sc.bg, color: sc.color, borderRadius: 100, fontFamily: "'Poppins',sans-serif", fontSize: 12, fontWeight: 700 }}>{inq.status}</span>
                </div>

                <div style={{ background: '#F8F9FC', borderRadius: 10, padding: '12px 16px', marginBottom: inq.adminNote ? 12 : 0 }}>
                  <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#8A97B0', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Your Message</div>
                  <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: '#4A5568', lineHeight: 1.6 }}>{inq.message}</div>
                </div>

                {inq.adminNote && (
                  <div style={{ background: 'rgba(201,168,76,0.06)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 10, padding: '12px 16px', marginTop: 12 }}>
                    <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#C9A84C', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>🏷️ Agent Response</div>
                    <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: '#4A5568', lineHeight: 1.6 }}>{inq.adminNote}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
