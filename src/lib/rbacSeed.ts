import {
  KEYS, saveUsers, saveRBACProperties, saveInquiries, saveVisits, saveSettings,
  RBACUser, RBACProperty, RBACInquiry, RBACVisit,
} from './rbac';

export function seedIfNeeded() {
  if (typeof window === 'undefined') return;
  if (localStorage.getItem(KEYS.INITIALIZED)) return;

  // ── Users ──────────────────────────────────────────────────────────────────
  const users: RBACUser[] = [
    {
      id: 'admin_1',
      name: 'Surya Admin',
      email: 'admin@suryahomes.in',
      phone: '+91 98765 43210',
      password: 'admin123',
      role: 'admin',
      status: 'active',
      joinedDate: '2023-01-01T00:00:00Z',
      lastLogin: new Date().toISOString(),
    },
    {
      id: 'admin_2',
      name: 'Rajesh Sharma',
      email: 'rajesh@suryahomes.in',
      phone: '+91 87654 32109',
      password: 'admin123',
      role: 'admin',
      status: 'active',
      joinedDate: '2023-06-01T00:00:00Z',
      lastLogin: new Date().toISOString(),
    },
    {
      id: 'user_1',
      name: 'Aman Jha',
      email: 'aman@example.com',
      phone: '+91 91234 56789',
      password: 'user123',
      role: 'user',
      status: 'active',
      joinedDate: '2024-03-15T00:00:00Z',
      lastLogin: '2024-05-10T00:00:00Z',
    },
    {
      id: 'user_2',
      name: 'Priya Singh',
      email: 'priya@example.com',
      phone: '+91 99887 76655',
      password: 'user123',
      role: 'user',
      status: 'active',
      joinedDate: '2024-04-01T00:00:00Z',
      lastLogin: '2024-05-08T00:00:00Z',
    },
    {
      id: 'user_3',
      name: 'Deepak Verma',
      email: 'deepak@example.com',
      phone: '+91 77665 54433',
      password: 'user123',
      role: 'user',
      status: 'inactive',
      joinedDate: '2024-02-20T00:00:00Z',
      lastLogin: '2024-03-01T00:00:00Z',
    },
  ];
  saveUsers(users);

  // ── Properties ─────────────────────────────────────────────────────────────
  const props: RBACProperty[] = [
    {
      id: 'p001',
      title: '3 BHK Premium Apartment',
      type: 'Flat', price: 7500000, priceLabel: '₹75 L',
      location: 'Sector 150, Greater Noida', area: 1450, bedrooms: 3, bathrooms: 2,
      description: 'Spacious 3 BHK premium apartment in Sector 150 with modern interiors.',
      imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      reraNumber: 'RERA-UP-GN-001', featured: true,
      approvalStatus: 'approved', activeStatus: 'active',
      addedDate: '2024-01-15T00:00:00Z', addedBy: 'admin_1',
    },
    {
      id: 'p002',
      title: '200 Sq Yd Residential Plot',
      type: 'Plot', price: 4200000, priceLabel: '₹42 L',
      location: 'Knowledge Park III, Greater Noida', area: 200, bedrooms: 0, bathrooms: 0,
      description: 'Prime corner plot in Knowledge Park III with all approvals.',
      imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
      reraNumber: 'RERA-UP-GN-002', featured: false,
      approvalStatus: 'approved', activeStatus: 'active',
      addedDate: '2024-01-10T00:00:00Z', addedBy: 'admin_1',
    },
    {
      id: 'p003',
      title: '4 BHK Luxury Villa',
      type: 'Villa', price: 15000000, priceLabel: '₹1.5 Cr',
      location: 'Yamuna Expressway, Greater Noida', area: 2800, bedrooms: 4, bathrooms: 3,
      description: 'Ultra-luxury villa with Italian marble, smart home automation.',
      imageUrl: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80',
      reraNumber: 'RERA-UP-GN-003', featured: true,
      approvalStatus: 'approved', activeStatus: 'active',
      addedDate: '2024-01-20T00:00:00Z', addedBy: 'admin_1',
    },
    {
      id: 'p004',
      title: '2 BHK Modern Apartment',
      type: 'Flat', price: 3800000, priceLabel: '₹38 L',
      location: 'Sector 62, Noida', area: 980, bedrooms: 2, bathrooms: 2,
      description: 'Well-designed 2 BHK near Sector 62 Metro Station.',
      imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
      reraNumber: 'RERA-UP-GN-004', featured: false,
      approvalStatus: 'approved', activeStatus: 'active',
      addedDate: '2024-01-05T00:00:00Z', addedBy: 'admin_1',
    },
    {
      id: 'p005',
      title: 'Commercial Office Space — Sector 18',
      type: 'Commercial', price: 22000000, priceLabel: '₹2.2 Cr',
      location: 'Sector 18, Noida', area: 3200, bedrooms: 0, bathrooms: 4,
      description: 'Premium Grade-A office space in commercial hub of Sector 18.',
      imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
      reraNumber: 'RERA-UP-ND-005', featured: false,
      approvalStatus: 'approved', activeStatus: 'active',
      addedDate: '2024-02-01T00:00:00Z', addedBy: 'admin_1',
    },
    {
      id: 'p006',
      title: '3 BHK Row House — Omega Sector',
      type: 'Villa', price: 9200000, priceLabel: '₹92 L',
      location: 'Omega Sector, Greater Noida', area: 1800, bedrooms: 3, bathrooms: 3,
      description: 'Elegant 3 BHK row house with private terrace and green belt view.',
      imageUrl: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80',
      reraNumber: 'RERA-UP-GN-006', featured: true,
      approvalStatus: 'approved', activeStatus: 'active',
      addedDate: '2024-01-25T00:00:00Z', addedBy: 'admin_1',
    },
    {
      id: 'p007',
      title: '1 BHK Studio Apartment — Noida Ext',
      type: 'Flat', price: 1800000, priceLabel: '₹18 L',
      location: 'Noida Extension, Greater Noida', area: 520, bedrooms: 1, bathrooms: 1,
      description: 'Compact studio apartment ideal for working professionals.',
      imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
      reraNumber: 'RERA-UP-GN-007', featured: false,
      approvalStatus: 'pending', activeStatus: 'active',
      addedDate: '2024-05-01T00:00:00Z', addedBy: 'user_1',
    },
    {
      id: 'p008',
      title: '500 Sq Yd Commercial Plot',
      type: 'Plot', price: 9500000, priceLabel: '₹95 L',
      location: 'Knowledge Park V, Greater Noida', area: 500, bedrooms: 0, bathrooms: 0,
      description: 'Large commercial plot in prime location. Suitable for showroom or office.',
      imageUrl: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800&q=80',
      reraNumber: 'RERA-UP-GN-008', featured: false,
      approvalStatus: 'pending', activeStatus: 'active',
      addedDate: '2024-05-05T00:00:00Z', addedBy: 'user_2',
    },
    {
      id: 'p009',
      title: '5 BHK Ultra Luxury Penthouse',
      type: 'Flat', price: 35000000, priceLabel: '₹3.5 Cr',
      location: 'Sector 128, Noida', area: 4200, bedrooms: 5, bathrooms: 5,
      description: 'Sky-high living with panoramic views and unmatched luxury.',
      imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
      reraNumber: 'RERA-UP-ND-009', featured: false,
      approvalStatus: 'rejected', activeStatus: 'inactive',
      rejectionReason: 'Missing RERA documentation.',
      addedDate: '2024-04-20T00:00:00Z', addedBy: 'user_3',
    },
    {
      id: 'p010',
      title: '2 BHK Ready-to-Move Flat — Indirapuram',
      type: 'Flat', price: 5500000, priceLabel: '₹55 L',
      location: 'Indirapuram, Ghaziabad', area: 1100, bedrooms: 2, bathrooms: 2,
      description: 'Ready-to-move flat with modern amenities near Vaishali Metro.',
      imageUrl: 'https://images.unsplash.com/photo-1565182999561-18d7dc61c393?w=800&q=80',
      reraNumber: 'RERA-UP-GZB-010', featured: false,
      approvalStatus: 'approved', activeStatus: 'active',
      addedDate: '2024-03-10T00:00:00Z', addedBy: 'admin_1',
    },
  ];
  saveRBACProperties(props);

  // ── Inquiries ──────────────────────────────────────────────────────────────
  const inquiries: RBACInquiry[] = [
    {
      id: 'inq_001', userId: 'user_1', userName: 'Aman Jha',
      userEmail: 'aman@example.com', userPhone: '+91 91234 56789',
      propertyId: 'p001', propertyTitle: '3 BHK Premium Apartment',
      message: 'Interested in scheduling a visit this weekend.', status: 'New',
      date: '2024-05-10T09:30:00Z',
    },
    {
      id: 'inq_002', userId: 'user_2', userName: 'Priya Singh',
      userEmail: 'priya@example.com', userPhone: '+91 99887 76655',
      propertyId: 'p003', propertyTitle: '4 BHK Luxury Villa',
      message: 'Please share more details about payment plan.', status: 'Replied',
      date: '2024-05-08T14:00:00Z', adminNote: 'Sent brochure via email.',
    },
    {
      id: 'inq_003', userId: 'user_1', userName: 'Aman Jha',
      userEmail: 'aman@example.com', userPhone: '+91 91234 56789',
      propertyId: 'p002', propertyTitle: '200 Sq Yd Residential Plot',
      message: 'Is the plot ready for immediate construction?', status: 'Closed',
      date: '2024-04-15T11:00:00Z', adminNote: 'Client leased a different plot.',
    },
    {
      id: 'inq_004', userId: 'user_2', userName: 'Priya Singh',
      userEmail: 'priya@example.com', userPhone: '+91 99887 76655',
      propertyId: 'p006', propertyTitle: '3 BHK Row House',
      message: 'What is the monthly maintenance charge?', status: 'New',
      date: '2024-05-12T16:30:00Z',
    },
    {
      id: 'inq_005', userId: 'user_3', userName: 'Deepak Verma',
      userEmail: 'deepak@example.com', userPhone: '+91 77665 54433',
      propertyId: 'p005', propertyTitle: 'Commercial Office Space',
      message: 'Need a space for 50 employees. Is this suitable?', status: 'Replied',
      date: '2024-04-28T10:00:00Z', adminNote: 'Office can accommodate 40-60 persons.',
    },
  ];
  saveInquiries(inquiries);

  // ── Visits ─────────────────────────────────────────────────────────────────
  const visits: RBACVisit[] = [
    {
      id: 'visit_001', userId: 'user_1', propertyId: 'p001',
      propertyTitle: '3 BHK Premium Apartment',
      propertyLocation: 'Sector 150, Greater Noida',
      date: '2024-05-20', time: '11:00', status: 'scheduled',
    },
    {
      id: 'visit_002', userId: 'user_2', propertyId: 'p003',
      propertyTitle: '4 BHK Luxury Villa',
      propertyLocation: 'Yamuna Expressway, Greater Noida',
      date: '2024-05-18', time: '14:30', status: 'completed',
    },
    {
      id: 'visit_003', userId: 'user_1', propertyId: 'p006',
      propertyTitle: '3 BHK Row House',
      propertyLocation: 'Omega Sector, Greater Noida',
      date: '2024-05-15', time: '10:00', status: 'cancelled',
    },
  ];
  saveVisits(visits);

  // ── Settings ───────────────────────────────────────────────────────────────
  saveSettings({
    companyName: 'Surya Homes',
    phone: '+91 98765 43210',
    email: 'info@suryahomes.in',
    whatsapp: '+91 98765 43210',
    heroHeadline: 'Find Your Dream Home in Greater Noida',
    heroSubheadline: 'Trusted real estate partner for premium properties',
    heroCTA: 'Explore Properties',
  });

  localStorage.setItem(KEYS.INITIALIZED, 'true');
  console.log('[Surya Homes] Seed data initialized.');
}
