'use client';
import { useEffect, useState } from 'react';
import { getRBACProperties, getUsers, getInquiries, exportCSV, RBACProperty, RBACUser, RBACInquiry } from '@/lib/rbac';

function StatBox({ label, value, icon }: { label: string; value: number; icon: string }) {
  return (
    <div style={{ background: 'white', borderRadius: 14, padding: '18px 20px', boxShadow: '0 2px 12px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0', display: 'flex', alignItems: 'center', gap: 14 }}>
      <div style={{ fontSize: 28 }}>{icon}</div>
      <div>
        <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, color: '#8A97B0', fontWeight: 500 }}>{label}</div>
        <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 24, fontWeight: 800, color: '#0A1628' }}>{value}</div>
      </div>
    </div>
  );
}

export default function ReportsPage() {
  const [props, setProps] = useState<RBACProperty[]>([]);
  const [users, setUsers] = useState<RBACUser[]>([]);
  const [inqs, setInqs] = useState<RBACInquiry[]>([]);

  useEffect(() => {
    setProps(getRBACProperties());
    setUsers(getUsers());
    setInqs(getInquiries());
  }, []);

  const exportProperties = () => {
    exportCSV('surya-homes-properties.csv', props.map(p => ({
      ID: p.id, Title: p.title, Type: p.type, Price: p.priceLabel,
      Location: p.location, Area: p.area, Bedrooms: p.bedrooms,
      Bathrooms: p.bathrooms, RERA: p.reraNumber,
      Featured: p.featured ? 'Yes' : 'No',
      Status: p.activeStatus, Approval: p.approvalStatus,
      'Added Date': new Date(p.addedDate).toLocaleDateString('en-IN'),
    })));
  };

  const exportUsers = () => {
    exportCSV('surya-homes-users.csv', users.map(u => ({
      ID: u.id, Name: u.name, Email: u.email, Phone: u.phone,
      Role: u.role, Status: u.status,
      Joined: new Date(u.joinedDate).toLocaleDateString('en-IN'),
      'Last Login': new Date(u.lastLogin).toLocaleDateString('en-IN'),
    })));
  };

  const exportInquiries = () => {
    exportCSV('surya-homes-inquiries.csv', inqs.map(i => ({
      ID: i.id, User: i.userName, Email: i.userEmail, Phone: i.userPhone,
      Property: i.propertyTitle, Message: i.message, Status: i.status,
      Date: new Date(i.date).toLocaleDateString('en-IN'),
      'Admin Note': i.adminNote || '',
    })));
  };

  const approved = props.filter(p => p.approvalStatus === 'approved').length;
  const pending = props.filter(p => p.approvalStatus === 'pending').length;
  const rejected = props.filter(p => p.approvalStatus === 'rejected').length;
  const featured = props.filter(p => p.featured).length;
  const admins = users.filter(u => u.role === 'admin').length;
  const activeUsers = users.filter(u => u.status === 'active').length;
  const newInqs = inqs.filter(i => i.status === 'New').length;

  const typeBreakdown = props.reduce<Record<string, number>>((acc, p) => { acc[p.type] = (acc[p.type] || 0) + 1; return acc; }, {});

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, color: '#C9A84C', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Analytics</div>
        <h1 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 28, fontWeight: 800, color: '#0A1628', margin: 0 }}>Reports & Export 📈</h1>
      </div>

      {/* Summary Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16, marginBottom: 28 }}>
        <StatBox label="Total Properties" value={props.length} icon="🏠" />
        <StatBox label="Approved" value={approved} icon="✅" />
        <StatBox label="Pending" value={pending} icon="⏳" />
        <StatBox label="Rejected" value={rejected} icon="❌" />
        <StatBox label="Featured" value={featured} icon="⭐" />
        <StatBox label="Total Users" value={users.length} icon="👥" />
        <StatBox label="Admins" value={admins} icon="🔑" />
        <StatBox label="Active Users" value={activeUsers} icon="🟢" />
        <StatBox label="Total Inquiries" value={inqs.length} icon="💬" />
        <StatBox label="New Inquiries" value={newInqs} icon="🆕" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 28 }}>
        {/* Property by Type */}
        <div style={{ background: 'white', borderRadius: 18, padding: 24, boxShadow: '0 2px 12px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0' }}>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 16, fontWeight: 700, color: '#0A1628', marginBottom: 16 }}>Properties by Type</h2>
          {Object.entries(typeBreakdown).map(([type, count]) => (
            <div key={type} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600, color: '#0A1628', width: 90, flexShrink: 0 }}>{type}</span>
              <div style={{ flex: 1, height: 8, background: '#F1F3F8', borderRadius: 4, overflow: 'hidden' }}>
                <div style={{ width: `${(count / props.length) * 100}%`, height: '100%', background: 'linear-gradient(90deg,#A8872E,#C9A84C)', borderRadius: 4, transition: 'width 0.5s' }} />
              </div>
              <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 700, color: '#C9A84C', width: 24, textAlign: 'right' }}>{count}</span>
            </div>
          ))}
        </div>

        {/* Inquiry Status */}
        <div style={{ background: 'white', borderRadius: 18, padding: 24, boxShadow: '0 2px 12px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0' }}>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 16, fontWeight: 700, color: '#0A1628', marginBottom: 16 }}>Inquiry Status</h2>
          {(['New', 'Replied', 'Closed'] as const).map(s => {
            const count = inqs.filter(i => i.status === s).length;
            const colors: Record<string, string> = { New: '#3b82f6', Replied: '#10b981', Closed: '#6b7280' };
            return (
              <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600, color: '#0A1628', width: 70, flexShrink: 0 }}>{s}</span>
                <div style={{ flex: 1, height: 8, background: '#F1F3F8', borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{ width: inqs.length ? `${(count / inqs.length) * 100}%` : '0%', height: '100%', background: colors[s], borderRadius: 4 }} />
                </div>
                <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 700, color: colors[s], width: 24, textAlign: 'right' }}>{count}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Export Section */}
      <div style={{ background: 'white', borderRadius: 18, padding: 28, boxShadow: '0 2px 12px rgba(10,22,40,0.06)', border: '1px solid #E2E6F0' }}>
        <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 16, fontWeight: 700, color: '#0A1628', marginBottom: 6 }}>📥 Export Data as CSV</h2>
        <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: '#8A97B0', marginBottom: 24 }}>Download complete data exports for offline analysis or reporting</p>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {[
            { label: 'Export Properties', count: props.length, icon: '🏠', fn: exportProperties },
            { label: 'Export Users', count: users.length, icon: '👥', fn: exportUsers },
            { label: 'Export Inquiries', count: inqs.length, icon: '💬', fn: exportInquiries },
          ].map(item => (
            <button key={item.label} onClick={item.fn} style={{ flex: '1 1 200px', padding: '18px 20px', background: '#F8F9FC', border: '1.5px solid #E2E6F0', borderRadius: 14, fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 14, color: '#0A1628', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12, transition: 'all 0.2s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = '#C9A84C'; (e.currentTarget as HTMLButtonElement).style.background = 'rgba(201,168,76,0.06)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = '#E2E6F0'; (e.currentTarget as HTMLButtonElement).style.background = '#F8F9FC'; }}>
              <span style={{ fontSize: 24 }}>{item.icon}</span>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#0A1628' }}>{item.label}</div>
                <div style={{ fontSize: 12, fontWeight: 500, color: '#8A97B0', marginTop: 2 }}>{item.count} records</div>
              </div>
              <span style={{ marginLeft: 'auto', color: '#C9A84C', fontSize: 18 }}>↓</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
