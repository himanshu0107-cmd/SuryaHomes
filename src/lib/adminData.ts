// Admin Data Management - Uses localStorage for CRUD operations

export interface AdminProperty {
  id: string;
  title: string;
  type: 'Flat' | 'Villa' | 'House' | 'Plot' | 'Commercial' | 'PG' | 'Hostel';
  price: string;
  priceLabel: string;
  location: string;
  city: string;
  bedrooms: number;
  bathrooms: number;
  area: string; // e.g. "1200 sq ft"
  description: string;
  amenities: string[];
  status: 'Available' | 'Rented';
  featured: boolean;
  imageUrl: string;
  images: string[];
  contactPhone: string;
  contactWhatsApp: string;
  listedDate: string;
  agent?: string;
  agentPhone?: string;
  badge?: string;
  gallery?: string[];
  furnishing?: 'Fully Furnished' | 'Semi Furnished' | 'Unfurnished';
  // Legacy fields for compatibility
  image?: string;
}

const STORAGE_KEY = 'surya_properties_v2';
const DEFAULT_PROPERTIES: AdminProperty[] = [
  {
    id: '1',
    title: '3 BHK Premium Apartment',
    type: 'Flat',
    price: '₹32,000/mo',
    priceLabel: '₹32,000/mo',
    location: 'Sector 150, Greater Noida',
    city: 'Greater Noida',
    bedrooms: 3,
    bathrooms: 2,
    area: '1450 sq ft',
    description: 'A spacious 3 BHK premium apartment in the heart of Sector 150. Features modern interiors, top-class amenities, and excellent connectivity to Noida Expressway.',
    amenities: ['Swimming Pool', 'Gym', 'Car Parking', '24/7 Security', 'Power Backup', 'Club House'],
    status: 'Available',
    featured: true,
    furnishing: 'Semi Furnished',
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80'],
    contactPhone: '+91 98765 43210',
    contactWhatsApp: '+91 98765 43210',
    listedDate: '2024-01-15',
    agent: 'Rajesh Sharma',
    agentPhone: '+91 98765 43210',
    badge: 'Featured',
  },
  {
    id: '2',
    title: '200 Sq Yd Residential Plot',
    type: 'Plot',
    price: '₹15,000/mo',
    priceLabel: '₹15,000/mo',
    location: 'Knowledge Park III, Greater Noida',
    city: 'Greater Noida',
    bedrooms: 0,
    bathrooms: 0,
    area: '200 sq yd',
    description: 'A prime corner plot in the prestigious Knowledge Park III. Surrounded by top schools and hospitals. Ready for custom leasing with all approvals.',
    amenities: ['Corner Plot', 'Gated Community', 'Wide Roads', 'Underground Drainage', 'Street Lights'],
    status: 'Available',
    featured: false,
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80'],
    contactPhone: '+91 87654 32109',
    contactWhatsApp: '+91 87654 32109',
    listedDate: '2024-01-10',
    agent: 'Priya Singh',
    agentPhone: '+91 87654 32109',
    badge: 'Best Value',
  },
  {
    id: '3',
    title: '4 BHK Luxury Villa',
    type: 'Villa',
    price: '₹68,000/mo',
    priceLabel: '₹68,000/mo',
    location: 'Yamuna Expressway, Greater Noida',
    city: 'Greater Noida',
    bedrooms: 4,
    bathrooms: 3,
    area: '2800 sq ft',
    description: 'An ultra-luxury 4 BHK villa on the Yamuna Expressway. Designed with imported Italian marble, smart home automation, and a breathtaking private garden.',
    amenities: ['Private Garden', 'Swimming Pool', '2 Car Garage', 'Modular Kitchen', 'Home Theater', 'Solar Panels'],
    status: 'Available',
    featured: true,
    imageUrl: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80'],
    contactPhone: '+91 76543 21098',
    contactWhatsApp: '+91 76543 21098',
    listedDate: '2024-01-20',
    agent: 'Amit Verma',
    agentPhone: '+91 76543 21098',
    badge: 'Premium',
  },
  {
    id: '4',
    title: '2 BHK Modern Apartment',
    type: 'Flat',
    price: '₹18,000/mo',
    priceLabel: '₹18,000/mo',
    location: 'Sector 62, Noida',
    city: 'Noida',
    bedrooms: 2,
    bathrooms: 2,
    area: '980 sq ft',
    description: 'Well-designed 2 BHK apartment with a modern layout and all essential amenities. Located near Sector 62 Metro Station for easy commute.',
    amenities: ['Gym', 'Play Area', 'CCTV', 'Intercom', 'Power Backup'],
    status: 'Available',
    featured: false,
    furnishing: 'Fully Furnished',
    imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80'],
    contactPhone: '+91 95432 10987',
    contactWhatsApp: '+91 95432 10987',
    listedDate: '2024-01-05',
    agent: 'Neha Gupta',
    agentPhone: '+91 95432 10987',
  },
  {
    id: '5',
    title: 'Commercial Office Space',
    type: 'Commercial',
    price: '₹1,10,000/mo',
    priceLabel: '₹1,10,000/mo',
    location: 'Sector 18, Noida',
    city: 'Noida',
    bedrooms: 0,
    bathrooms: 4,
    area: '3200 sq ft',
    description: 'Premium Grade-A office space in the commercial hub of Sector 18. Ideal for IT companies and MNCs looking for a prime Noida address.',
    amenities: ['High-Speed Elevator', 'Cafeteria', 'Ample Parking', 'Fiber Internet', '24/7 Security', 'Conference Room'],
    status: 'Available',
    featured: false,
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80'],
    contactPhone: '+91 88765 43210',
    contactWhatsApp: '+91 88765 43210',
    listedDate: '2024-02-01',
    agent: 'Suresh Kumar',
    agentPhone: '+91 88765 43210',
    badge: 'New Launch',
  },
  {
    id: '6',
    title: '3 BHK Row House',
    type: 'Villa',
    price: '₹38,000/mo',
    priceLabel: '₹38,000/mo',
    location: 'Omega Sector, Greater Noida',
    city: 'Greater Noida',
    bedrooms: 3,
    bathrooms: 3,
    area: '1800 sq ft',
    description: 'Elegant 3 BHK row house in a peaceful gated society with green belt view. Spacious terrace and open layout make it ideal for families.',
    amenities: ['Private Terrace', 'Stilt Parking', 'Green Belt View', 'Modular Kitchen', 'Security Cabin'],
    status: 'Available',
    featured: false,
    imageUrl: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80'],
    contactPhone: '+91 90876 54321',
    contactWhatsApp: '+91 90876 54321',
    listedDate: '2024-01-25',
    agent: 'Kavita Sharma',
    agentPhone: '+91 90876 54321',
  },
  // ── New Flat Listings ──────────────────────────────────────────
  {
    id: '7',
    title: '1 BHK Cozy Apartment',
    type: 'Flat',
    price: '₹12,000/mo',
    priceLabel: '₹12,000/mo',
    location: 'Sector 63, Noida',
    city: 'Noida',
    bedrooms: 1,
    bathrooms: 1,
    area: '520 sq ft',
    description: 'Well-maintained 1 BHK fully furnished apartment near Sector 63 IT hub. Modular kitchen, AC, wardrobe, and sofa included. Ideal for working professionals.',
    amenities: ['AC', 'Modular Kitchen', 'Wardrobe', 'CCTV', 'Power Backup', 'Lift'],
    status: 'Available',
    featured: false,
    furnishing: 'Fully Furnished',
    imageUrl: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800&q=80'],
    contactPhone: '+91 91234 56780',
    contactWhatsApp: '+91 91234 56780',
    listedDate: '2024-03-01',
    agent: 'Pooja Mehta',
    agentPhone: '+91 91234 56780',
    badge: 'New',
  },
  {
    id: '8',
    title: '1 BHK Starter Flat',
    type: 'Flat',
    price: '₹10,000/mo',
    priceLabel: '₹10,000/mo',
    location: 'Knowledge Park II, Greater Noida',
    city: 'Greater Noida',
    bedrooms: 1,
    bathrooms: 1,
    area: '480 sq ft',
    description: 'Affordable 1 BHK semi-furnished flat in a peaceful gated society. Close to metro station and major IT parks. Perfect for first-time tenants.',
    amenities: ['Gated Society', 'Park', 'Intercom', 'Power Backup', 'Metro Nearby'],
    status: 'Available',
    featured: false,
    furnishing: 'Semi Furnished',
    imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80'],
    contactPhone: '+91 92345 67891',
    contactWhatsApp: '+91 92345 67891',
    listedDate: '2024-03-05',
    agent: 'Rakesh Yadav',
    agentPhone: '+91 92345 67891',
  },
  {
    id: '9',
    title: '1 BHK Budget Flat',
    type: 'Flat',
    price: '₹8,000/mo',
    priceLabel: '₹8,000/mo',
    location: 'Sector 49, Noida',
    city: 'Noida',
    bedrooms: 1,
    bathrooms: 1,
    area: '440 sq ft',
    description: 'Budget-friendly unfurnished 1 BHK flat — great for tenants who want to furnish as per their own taste. Society has 24/7 security and wide roads.',
    amenities: ['24/7 Security', 'Wide Roads', 'Lift', 'Car Parking'],
    status: 'Available',
    featured: false,
    furnishing: 'Unfurnished',
    imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80'],
    contactPhone: '+91 93456 78902',
    contactWhatsApp: '+91 93456 78902',
    listedDate: '2024-03-08',
    agent: 'Deepak Tiwari',
    agentPhone: '+91 93456 78902',
    badge: 'Best Value',
  },
  {
    id: '10',
    title: '2 BHK Family Apartment',
    type: 'Flat',
    price: '₹16,000/mo',
    priceLabel: '₹16,000/mo',
    location: 'Sector 137, Noida',
    city: 'Noida',
    bedrooms: 2,
    bathrooms: 2,
    area: '940 sq ft',
    description: "Spacious 2 BHK semi-furnished apartment in one of Noida's most sought-after sectors. Close to expressway, schools, and hospitals.",
    amenities: ['Swimming Pool', 'Gym', 'Children Play Area', 'CCTV', 'Club House', 'Power Backup'],
    status: 'Available',
    featured: true,
    furnishing: 'Semi Furnished',
    imageUrl: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80'],
    contactPhone: '+91 94567 89013',
    contactWhatsApp: '+91 94567 89013',
    listedDate: '2024-03-10',
    agent: 'Anita Sharma',
    agentPhone: '+91 94567 89013',
    badge: 'Featured',
  },
  {
    id: '11',
    title: '2 BHK Ready-to-Move Flat',
    type: 'Flat',
    price: '₹20,000/mo',
    priceLabel: '₹20,000/mo',
    location: 'Sector 150, Greater Noida',
    city: 'Greater Noida',
    bedrooms: 2,
    bathrooms: 2,
    area: '1050 sq ft',
    description: 'Unfurnished 2 BHK flat in a premium high-rise society. Vastu-compliant layout, large balcony with expressway view, and ready for immediate tenancy.',
    amenities: ['High-Rise Tower', 'Expressway View', 'Gym', 'Swimming Pool', 'Jogging Track'],
    status: 'Available',
    featured: false,
    furnishing: 'Unfurnished',
    imageUrl: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80'],
    contactPhone: '+91 95678 90124',
    contactWhatsApp: '+91 95678 90124',
    listedDate: '2024-03-12',
    agent: 'Vikas Joshi',
    agentPhone: '+91 95678 90124',
  },
  {
    id: '12',
    title: '3 BHK Luxury Flat',
    type: 'Flat',
    price: '₹35,000/mo',
    priceLabel: '₹35,000/mo',
    location: 'Sector 78, Noida',
    city: 'Noida',
    bedrooms: 3,
    bathrooms: 3,
    area: '1650 sq ft',
    description: 'Fully furnished 3 BHK luxury apartment with Italian marble flooring, modular kitchen, home theatre setup, and smart home automation. Move in today!',
    amenities: ['Smart Home', 'Italian Marble', 'Home Theatre', 'Modular Kitchen', 'Rooftop Pool', 'Concierge'],
    status: 'Available',
    featured: true,
    furnishing: 'Fully Furnished',
    imageUrl: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80'],
    contactPhone: '+91 96789 01235',
    contactWhatsApp: '+91 96789 01235',
    listedDate: '2024-03-15',
    agent: 'Sunita Rao',
    agentPhone: '+91 96789 01235',
    badge: 'Premium',
  },
  {
    id: '13',
    title: '3 BHK Spacious Flat',
    type: 'Flat',
    price: '₹28,000/mo',
    priceLabel: '₹28,000/mo',
    location: 'Yamuna Expressway, Greater Noida',
    city: 'Greater Noida',
    bedrooms: 3,
    bathrooms: 2,
    area: '1520 sq ft',
    description: 'Affordable unfurnished 3 BHK flat on the Yamuna Expressway corridor. Excellent connectivity to Agra and Delhi. RERA approved, clean title.',
    amenities: ['RERA Approved', 'Car Parking', 'Gated Society', 'Park', '24/7 Security'],
    status: 'Available',
    featured: false,
    furnishing: 'Unfurnished',
    imageUrl: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800&q=80'],
    contactPhone: '+91 97890 12346',
    contactWhatsApp: '+91 97890 12346',
    listedDate: '2024-03-18',
    agent: 'Mohit Gupta',
    agentPhone: '+91 97890 12346',
  },
  {
    id: '14',
    title: '4 BHK Penthouse',
    type: 'Flat',
    price: '₹80,000/mo',
    priceLabel: '₹80,000/mo',
    location: 'Sector 150, Greater Noida',
    city: 'Greater Noida',
    bedrooms: 4,
    bathrooms: 4,
    area: '3200 sq ft',
    description: 'Ultra-luxury fully furnished penthouse with private terrace, 270° city view, chef-grade kitchen, jacuzzi, and dedicated butler service. The pinnacle of urban living.',
    amenities: ['Private Terrace', 'Jacuzzi', 'Chef Kitchen', 'Butler Service', 'Infinity Pool', 'Helipad Access'],
    status: 'Available',
    featured: true,
    furnishing: 'Fully Furnished',
    imageUrl: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&q=80'],
    contactPhone: '+91 98901 23457',
    contactWhatsApp: '+91 98901 23457',
    listedDate: '2024-03-20',
    agent: 'Arjun Kapoor',
    agentPhone: '+91 98901 23457',
    badge: 'Luxury',
  },
  {
    id: '15',
    title: '4 BHK Premium Flat',
    type: 'Flat',
    price: '₹50,000/mo',
    priceLabel: '₹50,000/mo',
    location: 'Sector 128, Noida',
    city: 'Noida',
    bedrooms: 4,
    bathrooms: 3,
    area: '2600 sq ft',
    description: 'Semi-furnished 4 BHK flat in a prestigious high-rise. Comes with modular kitchen, wardrobes, and premium fittings. Perfect for large families who want space and elegance.',
    amenities: ['Modular Kitchen', 'Wardrobes', 'Club House', 'Squash Court', 'Meditation Garden', '3-Tier Security'],
    status: 'Available',
    featured: false,
    furnishing: 'Semi Furnished',
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80'],
    contactPhone: '+91 99012 34568',
    contactWhatsApp: '+91 99012 34568',
    listedDate: '2024-03-22',
    agent: 'Prerna Singh',
    agentPhone: '+91 99012 34568',
    badge: 'New Launch',
  },
];

// Initialize localStorage if empty
export function initializeStorage() {
  if (typeof window === 'undefined') return;
  
  const existing = localStorage.getItem(STORAGE_KEY);
  if (!existing) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PROPERTIES));
  }
}

// Get all properties
export function getProperties(): AdminProperty[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : DEFAULT_PROPERTIES;
  } catch {
    return DEFAULT_PROPERTIES;
  }
}

// Get single property by ID
export function getPropertyById(id: string): AdminProperty | null {
  const properties = getProperties();
  return properties.find(p => p.id === id) || null;
}

// Save all properties
export function saveProperties(properties: AdminProperty[]) {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(properties));
  } catch (error) {
    console.error('Failed to save properties:', error);
  }
}

// Add new property
export function addProperty(property: Omit<AdminProperty, 'id'>): AdminProperty {
  const properties = getProperties();
  const newProperty: AdminProperty = {
    ...property,
    id: Date.now().toString(),
  };
  properties.push(newProperty);
  saveProperties(properties);
  return newProperty;
}

// Update existing property
export function updateProperty(id: string, updates: Partial<AdminProperty>): AdminProperty | null {
  const properties = getProperties();
  const index = properties.findIndex(p => p.id === id);
  
  if (index === -1) return null;
  
  const updated = { ...properties[index], ...updates, id };
  properties[index] = updated;
  saveProperties(properties);
  return updated;
}

// Delete property
export function deleteProperty(id: string): boolean {
  const properties = getProperties();
  const filtered = properties.filter(p => p.id !== id);
  
  if (filtered.length === properties.length) return false;
  
  saveProperties(filtered);
  return true;
}

// Get properties by status
export function getPropertiesByStatus(status: AdminProperty['status']): AdminProperty[] {
  return getProperties().filter(p => p.status === status);
}

// Get featured properties
export function getFeaturedProperties(): AdminProperty[] {
  return getProperties().filter(p => p.featured);
}

// Get properties by type
export function getPropertiesByType(type: AdminProperty['type']): AdminProperty[] {
  return getProperties().filter(p => p.type === type);
}

// Get properties by city
export function getPropertiesByCity(city: string): AdminProperty[] {
  return getProperties().filter(p => p.city === city);
}

// Get all cities
export function getCities(): string[] {
  const properties = getProperties();
  return [...new Set(properties.map(p => p.city))].sort();
}

// Get property stats
export function getPropertyStats() {
  const properties = getProperties();
  
  const typeCount: Record<string, number> = {};
  const statusCount: Record<string, number> = {};
  
  properties.forEach(p => {
    typeCount[p.type] = (typeCount[p.type] || 0) + 1;
    statusCount[p.status] = (statusCount[p.status] || 0) + 1;
  });
  
  return {
    total: properties.length,
    featured: properties.filter(p => p.featured).length,
    byType: typeCount,
    byStatus: statusCount,
    recentAdditions: properties
      .sort((a, b) => new Date(b.listedDate).getTime() - new Date(a.listedDate).getTime())
      .slice(0, 5),
  };
}
