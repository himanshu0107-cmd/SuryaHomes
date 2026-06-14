'use client';
import React, { useState, useEffect } from 'react';
import { getListings, updateListingYoutubeUrl, initializeListings } from '@/lib/listingsData';
import { MarketplaceListing } from '@/data/listings';

export default function AdminPropertyVideosPage() {
  const [listings, setListings] = useState<MarketplaceListing[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editUrl, setEditUrl] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    initializeListings();
    refreshListings();
  }, []);

  const refreshListings = () => {
    setListings(getListings());
  };

  const handleEdit = (listing: MarketplaceListing) => {
    setEditingId(listing.id);
    setEditUrl(listing.youtubeUrl || '');
  };

  const handleSave = (id: string) => {
    updateListingYoutubeUrl(id, editUrl);
    setEditingId(null);
    setEditUrl('');
    refreshListings();
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditUrl('');
  };

  const filteredListings = listings.filter(listing => {
    return listing.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
           listing.location.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 24, fontWeight: 700, color: '#0A1628', margin: 0, marginBottom: 8 }}>
          Property Video Management
        </h1>
        <p style={{ color: '#64748b', fontSize: 14 }}>
          Manage YouTube video links for all marketplace properties
        </p>
      </div>

      <div style={{ background: 'white', borderRadius: 16, padding: 20, marginBottom: 24, boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
        <div style={{ maxWidth: 400 }}>
          <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 13, color: '#0A1628' }}>Search Properties</label>
          <input
            type="text"
            placeholder="Search by title or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 14, fontFamily: "'Poppins',sans-serif" }}
          />
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }}>
        <div style={{ background: 'white', borderRadius: 12, padding: 20, boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: '#0A1628', fontFamily: "'Poppins',sans-serif" }}>{listings.length}</div>
          <div style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>Total Properties</div>
        </div>
        <div style={{ background: 'white', borderRadius: 12, padding: 20, boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: '#10B981', fontFamily: "'Poppins',sans-serif" }}>
            {listings.filter(l => l.youtubeUrl).length}
          </div>
          <div style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>With Videos</div>
        </div>
        <div style={{ background: 'white', borderRadius: 12, padding: 20, boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: '#EF4444', fontFamily: "'Poppins',sans-serif" }}>
            {listings.filter(l => !l.youtubeUrl).length}
          </div>
          <div style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>Without Videos</div>
        </div>
      </div>

      {/* Listings Table */}
      <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
        <div style={{ marginBottom: 20 }}>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 18, fontWeight: 600, margin: 0 }}>
            All Properties ({filteredListings.length})
          </h2>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: "'Poppins',sans-serif", fontSize: 14 }}>
            <thead>
              <tr style={{ background: '#f8f9fc', borderBottom: '2px solid #e2e8f0', textAlign: 'left' }}>
                <th style={{ padding: 12, color: '#64748b', fontWeight: 600 }}>Property</th>
                <th style={{ padding: 12, color: '#64748b', fontWeight: 600 }}>Type</th>
                <th style={{ padding: 12, color: '#64748b', fontWeight: 600 }}>Location</th>
                <th style={{ padding: 12, color: '#64748b', fontWeight: 600 }}>Price</th>
                <th style={{ padding: 12, color: '#64748b', fontWeight: 600 }}>Video Status</th>
                <th style={{ padding: 12, color: '#64748b', fontWeight: 600, textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredListings.map(listing => (
                <tr key={listing.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td style={{ padding: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <img src={listing.image} alt={listing.title} style={{ width: 60, height: 60, borderRadius: 8, objectFit: 'cover' }} />
                      <div>
                        <div style={{ fontWeight: 600, color: '#0A1628', marginBottom: 2 }}>{listing.title}</div>
                        <div style={{ fontSize: 12, color: '#64748b' }}>{listing.category} • {listing.bedrooms}BHK</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: 12 }}>
                    <span style={{
                      padding: '4px 10px', borderRadius: 12, fontSize: 12, fontWeight: 600,
                      background: '#dbeafe',
                      color: '#1e40af'
                    }}>
                      Rent
                    </span>
                  </td>
                  <td style={{ padding: 12, color: '#4A5568' }}>{listing.location}</td>
                  <td style={{ padding: 12, fontWeight: 600, color: '#C9A84C' }}>{listing.price}</td>
                  <td style={{ padding: 12 }}>
                    {listing.youtubeUrl ? (
                      <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#10B981', fontSize: 13, fontWeight: 600 }}>
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#10B981' }} />
                        Video Added
                      </span>
                    ) : (
                      <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#EF4444', fontSize: 13, fontWeight: 600 }}>
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#EF4444' }} />
                        No Video
                      </span>
                    )}
                  </td>
                  <td style={{ padding: 12, textAlign: 'right' }}>
                    {editingId === listing.id ? (
                      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                        <button
                          onClick={() => handleSave(listing.id)}
                          style={{ padding: '6px 12px', borderRadius: 6, background: '#10B981', color: 'white', border: 'none', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}
                        >
                          Save
                        </button>
                        <button
                          onClick={handleCancel}
                          style={{ padding: '6px 12px', borderRadius: 6, background: '#f1f5f9', color: '#64748b', border: 'none', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleEdit(listing)}
                        style={{ padding: '6px 16px', borderRadius: 6, background: '#C9A84C', color: '#0A1628', border: 'none', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}
                      >
                        {listing.youtubeUrl ? 'Edit Video' : 'Add Video'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {editingId && (
                <tr style={{ background: '#f8f9fc' }}>
                  <td colSpan={6} style={{ padding: 16 }}>
                    <div style={{ maxWidth: 800 }}>
                      <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 13, color: '#0A1628' }}>
                        YouTube Embed URL
                      </label>
                      <input
                        type="text"
                        value={editUrl}
                        onChange={(e) => setEditUrl(e.target.value)}
                        placeholder="https://www.youtube.com/embed/VIDEO_ID"
                        style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '2px solid #C9A84C', fontSize: 14, fontFamily: "'Poppins',sans-serif" }}
                        autoFocus
                      />
                      <div style={{ marginTop: 8, fontSize: 12, color: '#64748b' }}>
                        💡 Tip: Use the embed URL format: https://www.youtube.com/embed/VIDEO_ID
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {filteredListings.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: '#64748b' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>No properties found</div>
            <div style={{ fontSize: 14 }}>Try adjusting your search or filters</div>
          </div>
        )}
      </div>
    </div>
  );
}
