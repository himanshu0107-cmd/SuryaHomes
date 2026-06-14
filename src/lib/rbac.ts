// ─── Surya Homes RBAC — Auth & Data Utilities ────────────────────────────────
// All data stored in localStorage. Compatible with Next.js (client-side only).

export type UserRole = 'admin' | 'user';
export type UserStatus = 'active' | 'inactive';
export type ApprovalStatus = 'approved' | 'pending' | 'rejected';
export type InquiryStatus = 'New' | 'Replied' | 'Closed';
export type VisitStatus = 'scheduled' | 'cancelled' | 'completed';

// ── Types ─────────────────────────────────────────────────────────────────────

export interface RBACUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string; // plain text for demo
  role: UserRole;
  status: UserStatus;
  joinedDate: string;
  lastLogin: string;
  profilePhoto?: string;
}

export interface RBACProperty {
  id: string;
  title: string;
  type: 'Flat' | 'Plot' | 'Villa' | 'Commercial';
  price: number;
  priceLabel: string;
  location: string;
  area: number;
  bedrooms: number;
  bathrooms: number;
  description: string;
  imageUrl: string;
  reraNumber: string;
  featured: boolean;
  approvalStatus: ApprovalStatus;
  activeStatus: 'active' | 'inactive';
  rejectionReason?: string;
  addedDate: string;
  addedBy: string; // userId
}

export interface RBACInquiry {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  propertyId: string;
  propertyTitle: string;
  message: string;
  date: string;
  status: InquiryStatus;
  adminNote?: string;
}

export interface RBACVisit {
  id: string;
  userId: string;
  propertyId: string;
  propertyTitle: string;
  propertyLocation: string;
  date: string;
  time: string;
  status: VisitStatus;
}

export interface RBACWishlist {
  userId: string;
  propertyIds: string[];
}

export interface SiteSettings {
  companyName: string;
  phone: string;
  email: string;
  whatsapp: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroCTA: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  by: string;
  timestamp: string;
}

// ── Storage Keys ──────────────────────────────────────────────────────────────

export const KEYS = {
  INITIALIZED: 'suryaHomes_initialized',
  USERS: 'sh_users',
  PROPERTIES: 'sh_rbac_properties',
  INQUIRIES: 'sh_inquiries',
  VISITS: 'sh_visits',
  WISHLISTS: 'sh_wishlists',
  SETTINGS: 'sh_settings',
  ACTIVITY: 'sh_activity',
  SESSION: 'sh_session',
} as const;

// ── Session ───────────────────────────────────────────────────────────────────

export function getLoggedInUser(): RBACUser | null {
  if (typeof window === 'undefined') return null;
  try {
    const s = localStorage.getItem(KEYS.SESSION);
    return s ? JSON.parse(s) : null;
  } catch { return null; }
}

export function setSession(user: RBACUser) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEYS.SESSION, JSON.stringify(user));
}

export function clearSession() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(KEYS.SESSION);
  // also clear legacy admin token
  localStorage.removeItem('surya_admin_token');
}

export function isAdmin(): boolean {
  const u = getLoggedInUser();
  return u?.role === 'admin';
}

export function isLoggedIn(): boolean {
  return getLoggedInUser() !== null;
}

// ── Users CRUD ────────────────────────────────────────────────────────────────

export function getUsers(): RBACUser[] {
  if (typeof window === 'undefined') return [];
  try {
    const d = localStorage.getItem(KEYS.USERS);
    return d ? JSON.parse(d) : [];
  } catch { return []; }
}

export function saveUsers(users: RBACUser[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEYS.USERS, JSON.stringify(users));
}

export function getUserById(id: string): RBACUser | null {
  return getUsers().find(u => u.id === id) || null;
}

export function getUserByEmail(email: string): RBACUser | null {
  return getUsers().find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
}

export function upsertUser(user: RBACUser) {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === user.id);
  if (idx >= 0) users[idx] = user; else users.push(user);
  saveUsers(users);
}

export function deleteUser(id: string) {
  saveUsers(getUsers().filter(u => u.id !== id));
}

export function login(email: string, password: string): RBACUser | null {
  const user = getUserByEmail(email);
  if (!user || user.password !== password) return null;
  if (user.status === 'inactive') return null;
  const updated = { ...user, lastLogin: new Date().toISOString() };
  upsertUser(updated);
  setSession(updated);
  // set legacy admin token for existing admin pages
  if (updated.role === 'admin') {
    localStorage.setItem('surya_admin_token', 'admin-token-' + Date.now());
  }
  logActivity(`User ${user.name} logged in`, user.name);
  return updated;
}

export function registerUser(data: Omit<RBACUser, 'id' | 'role' | 'status' | 'joinedDate' | 'lastLogin'>): RBACUser | string {
  if (getUserByEmail(data.email)) return 'Email already registered.';
  const user: RBACUser = {
    ...data,
    id: 'u_' + Date.now(),
    role: 'user',
    status: 'active',
    joinedDate: new Date().toISOString(),
    lastLogin: new Date().toISOString(),
  };
  upsertUser(user);
  setSession(user);
  logActivity(`New user registered: ${user.name}`, user.name);
  return user;
}

// ── Properties CRUD ───────────────────────────────────────────────────────────

export function getRBACProperties(): RBACProperty[] {
  if (typeof window === 'undefined') return [];
  try {
    const d = localStorage.getItem(KEYS.PROPERTIES);
    return d ? JSON.parse(d) : [];
  } catch { return []; }
}

export function saveRBACProperties(props: RBACProperty[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEYS.PROPERTIES, JSON.stringify(props));
}

export function getRBACPropertyById(id: string): RBACProperty | null {
  return getRBACProperties().find(p => p.id === id) || null;
}

export function getApprovedProperties(): RBACProperty[] {
  return getRBACProperties().filter(p => p.approvalStatus === 'approved' && p.activeStatus === 'active');
}

export function getPendingProperties(): RBACProperty[] {
  return getRBACProperties().filter(p => p.approvalStatus === 'pending');
}

export function addRBACProperty(data: Omit<RBACProperty, 'id' | 'addedDate'>): RBACProperty {
  const props = getRBACProperties();
  const p: RBACProperty = { ...data, id: 'prop_' + Date.now(), addedDate: new Date().toISOString() };
  props.push(p);
  saveRBACProperties(props);
  logActivity(`Property added: ${p.title}`, data.addedBy);
  return p;
}

export function updateRBACProperty(id: string, updates: Partial<RBACProperty>): RBACProperty | null {
  const props = getRBACProperties();
  const idx = props.findIndex(p => p.id === id);
  if (idx < 0) return null;
  props[idx] = { ...props[idx], ...updates, id };
  saveRBACProperties(props);
  return props[idx];
}

export function deleteRBACProperty(id: string) {
  saveRBACProperties(getRBACProperties().filter(p => p.id !== id));
  logActivity(`Property deleted: ${id}`, 'admin');
}

export function approveProperty(id: string): void {
  updateRBACProperty(id, { approvalStatus: 'approved', rejectionReason: undefined });
  logActivity(`Property approved: ${id}`, 'admin');
}

export function rejectProperty(id: string, reason: string): void {
  updateRBACProperty(id, { approvalStatus: 'rejected', rejectionReason: reason });
  logActivity(`Property rejected: ${id} — ${reason}`, 'admin');
}

// ── Inquiries CRUD ────────────────────────────────────────────────────────────

export function getInquiries(): RBACInquiry[] {
  if (typeof window === 'undefined') return [];
  try {
    const d = localStorage.getItem(KEYS.INQUIRIES);
    return d ? JSON.parse(d) : [];
  } catch { return []; }
}

export function saveInquiries(inquiries: RBACInquiry[]) {
  localStorage.setItem(KEYS.INQUIRIES, JSON.stringify(inquiries));
}

export function addInquiry(data: Omit<RBACInquiry, 'id' | 'date' | 'status'>): RBACInquiry {
  const inqs = getInquiries();
  const inq: RBACInquiry = { ...data, id: 'inq_' + Date.now(), date: new Date().toISOString(), status: 'New' };
  inqs.push(inq);
  saveInquiries(inqs);
  logActivity(`Inquiry received for: ${data.propertyTitle}`, data.userName);
  return inq;
}

export function getUserInquiries(userId: string): RBACInquiry[] {
  return getInquiries().filter(i => i.userId === userId);
}

export function updateInquiryStatus(id: string, status: InquiryStatus, adminNote?: string) {
  const inqs = getInquiries();
  const idx = inqs.findIndex(i => i.id === id);
  if (idx >= 0) { inqs[idx] = { ...inqs[idx], status, adminNote: adminNote ?? inqs[idx].adminNote }; }
  saveInquiries(inqs);
}

// ── Visits CRUD ───────────────────────────────────────────────────────────────

export function getVisits(): RBACVisit[] {
  if (typeof window === 'undefined') return [];
  try {
    const d = localStorage.getItem(KEYS.VISITS);
    return d ? JSON.parse(d) : [];
  } catch { return []; }
}

export function saveVisits(visits: RBACVisit[]) {
  localStorage.setItem(KEYS.VISITS, JSON.stringify(visits));
}

export function addVisit(data: Omit<RBACVisit, 'id' | 'status'>): RBACVisit {
  const visits = getVisits();
  const visit: RBACVisit = { ...data, id: 'visit_' + Date.now(), status: 'scheduled' };
  visits.push(visit);
  saveVisits(visits);
  logActivity(`Visit scheduled for: ${data.propertyTitle}`, data.userId);
  return visit;
}

export function getUserVisits(userId: string): RBACVisit[] {
  return getVisits().filter(v => v.userId === userId);
}

export function cancelVisit(id: string) {
  const visits = getVisits();
  const idx = visits.findIndex(v => v.id === id);
  if (idx >= 0) visits[idx].status = 'cancelled';
  saveVisits(visits);
}

// ── Wishlist ──────────────────────────────────────────────────────────────────

export function getWishlist(userId: string): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const d = localStorage.getItem(KEYS.WISHLISTS);
    const all: Record<string, string[]> = d ? JSON.parse(d) : {};
    return all[userId] || [];
  } catch { return []; }
}

export function toggleWishlist(userId: string, propertyId: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const d = localStorage.getItem(KEYS.WISHLISTS);
    const all: Record<string, string[]> = d ? JSON.parse(d) : {};
    const list = all[userId] || [];
    const idx = list.indexOf(propertyId);
    if (idx >= 0) { list.splice(idx, 1); } else { list.push(propertyId); }
    all[userId] = list;
    localStorage.setItem(KEYS.WISHLISTS, JSON.stringify(all));
    return idx < 0; // true = added
  } catch { return false; }
}

export function isInWishlist(userId: string, propertyId: string): boolean {
  return getWishlist(userId).includes(propertyId);
}

// ── Settings ──────────────────────────────────────────────────────────────────

const DEFAULT_SETTINGS: SiteSettings = {
  companyName: 'Surya Homes',
  phone: '+91 98765 43210',
  email: 'info@suryahomes.in',
  whatsapp: '+91 98765 43210',
  heroHeadline: 'Find Your Dream Home in Greater Noida',
  heroSubheadline: 'Trusted real estate partner for premium properties',
  heroCTA: 'Explore Properties',
};

export function getSettings(): SiteSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const d = localStorage.getItem(KEYS.SETTINGS);
    return d ? { ...DEFAULT_SETTINGS, ...JSON.parse(d) } : DEFAULT_SETTINGS;
  } catch { return DEFAULT_SETTINGS; }
}

export function saveSettings(settings: Partial<SiteSettings>) {
  const current = getSettings();
  localStorage.setItem(KEYS.SETTINGS, JSON.stringify({ ...current, ...settings }));
}

// ── Activity Log ──────────────────────────────────────────────────────────────

export function logActivity(action: string, by: string) {
  if (typeof window === 'undefined') return;
  try {
    const d = localStorage.getItem(KEYS.ACTIVITY);
    const logs: ActivityLog[] = d ? JSON.parse(d) : [];
    logs.unshift({ id: 'log_' + Date.now(), action, by, timestamp: new Date().toISOString() });
    if (logs.length > 50) logs.pop();
    localStorage.setItem(KEYS.ACTIVITY, JSON.stringify(logs));
  } catch { /* ignore */ }
}

export function getActivityLogs(): ActivityLog[] {
  if (typeof window === 'undefined') return [];
  try {
    const d = localStorage.getItem(KEYS.ACTIVITY);
    return d ? JSON.parse(d) : [];
  } catch { return []; }
}

// ── CSV Export ────────────────────────────────────────────────────────────────

export function exportCSV(filename: string, rows: Record<string, unknown>[]) {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const csv = [
    headers.join(','),
    ...rows.map(r => headers.map(h => `"${String(r[h] ?? '').replace(/"/g, '""')}"`).join(',')),
  ].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}
