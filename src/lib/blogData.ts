// ─── Surya Homes · Blog Data Management ──────────────────────────────────────

export type BlogStatus = 'Published' | 'Draft' | 'Archived';

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  color: string; // hex color for UI
  postCount: number;
  createdAt: string;
}

export interface BlogTag {
  id: string;
  name: string;
  slug: string;
  color: string;
  postCount: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  categoryId: string;
  tagIds: string[];
  author: string;
  authorRole: string;
  status: BlogStatus;
  featured: boolean;
  views: number;
  readTime: number; // minutes
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

// ─── Storage Keys ─────────────────────────────────────────────────────────────
const POSTS_KEY = 'surya_blog_posts_v1';
const CATS_KEY = 'surya_blog_categories_v1';
const TAGS_KEY = 'surya_blog_tags_v1';

// ─── Default Categories ───────────────────────────────────────────────────────
const DEFAULT_CATEGORIES: BlogCategory[] = [
  { id: 'cat-1', name: 'Real Estate Tips', slug: 'real-estate-tips', description: 'Expert advice for renters and tenants', color: '#C9A84C', postCount: 2, createdAt: '2026-01-01' },
  { id: 'cat-2', name: 'Market Trends', slug: 'market-trends', description: 'NCR property market updates', color: '#3B82F6', postCount: 1, createdAt: '2026-01-05' },
  { id: 'cat-3', name: 'Home Decor', slug: 'home-decor', description: 'Interior design and decor ideas', color: '#10B981', postCount: 1, createdAt: '2026-01-10' },
  { id: 'cat-4', name: 'Rental Insights', slug: 'rental-insights', description: 'Smart property rental strategies', color: '#8B5CF6', postCount: 1, createdAt: '2026-01-15' },
];

// ─── Default Tags ─────────────────────────────────────────────────────────────
const DEFAULT_TAGS: BlogTag[] = [
  { id: 'tag-1', name: 'Greater Noida', slug: 'greater-noida', color: '#F97316', postCount: 3 },
  { id: 'tag-2', name: 'Noida', slug: 'noida', color: '#EF4444', postCount: 2 },
  { id: 'tag-3', name: 'Flats', slug: 'flats', color: '#3B82F6', postCount: 4 },
  { id: 'tag-4', name: 'Renting', slug: 'renting', color: '#8B5CF6', postCount: 2 },
  { id: 'tag-5', name: 'First Home', slug: 'first-home', color: '#10B981', postCount: 1 },
  { id: 'tag-6', name: 'RERA', slug: 'rera', color: '#C9A84C', postCount: 2 },
];

// ─── Default Posts ────────────────────────────────────────────────────────────
const DEFAULT_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    title: 'Top 5 Things to Check Before Renting a Flat in Greater Noida',
    slug: 'top-5-things-check-before-renting-flat-greater-noida',
    excerpt: 'Renting your first flat in Greater Noida? Here are the five most important checks every smart tenant must do before signing the lease.',
    content: `<h2>1. RERA Registration</h2><p>Always verify the project's RERA registration on the UP RERA portal. A valid RERA ID protects your tenancy and ensures the builder is accountable to delivery timelines.</p><h2>2. Builder's Track Record</h2><p>Research completed projects by the same builder. Visit previous projects to check construction quality, amenity delivery, and on-time possession history.</p><h2>3. Location & Connectivity</h2><p>Greater Noida is well-connected via the Yamuna Expressway and metro corridor. Check proximity to your workplace, schools, and hospitals before deciding.</p><h2>4. Legal Title & Approvals</h2><p>Verify the land title is clear, the layout plan is approved by GNIDA, and the building plan is sanctioned. Hire a property lawyer for due diligence.</p><h2>5. Hidden Costs</h2><p>Ask about maintenance charges, car parking fees, club membership, and stamp duty. These can add 10–15% to your total cost.</p>`,
    coverImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80',
    categoryId: 'cat-1',
    tagIds: ['tag-1', 'tag-3', 'tag-5', 'tag-6'],
    author: 'Surya Homes Editorial',
    authorRole: 'Property Expert',
    status: 'Published',
    featured: true,
    views: 1247,
    readTime: 5,
    publishedAt: '2026-04-10',
    createdAt: '2026-04-09',
    updatedAt: '2026-04-10',
  },
  {
    id: 'post-2',
    title: 'Noida Rental Market: What to Expect in 2026',
    slug: 'noida-rental-market-2026-outlook',
    excerpt: 'An in-depth analysis of the Noida NCR rental real estate market, rent trends, upcoming infrastructure, and the best sectors to rent a home this year.',
    content: `<h2>NCR Rental Market Overview</h2><p>The Noida rental real estate market has shown consistent 8–12% year-on-year growth in demand, driven by IT sector growth, metro expansion, and improved expressway connectivity.</p><h2>Best Sectors to Watch</h2><p>Sector 150, Sector 137, and the Yamuna Expressway corridor continue to attract tenants. Tech Zone IV in Greater Noida is emerging as an IT hub, pushing demand for nearby rental properties.</p><h2>Rent Forecast</h2><p>Experts predict a 10–14% rental yield growth in premium segments and 6–8% in mid-range housing for 2026, making now an excellent time to secure your dream rental.</p>`,
    coverImage: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    categoryId: 'cat-2',
    tagIds: ['tag-2', 'tag-4', 'tag-6'],
    author: 'Amit Verma',
    authorRole: 'Senior Analyst',
    status: 'Published',
    featured: false,
    views: 892,
    readTime: 7,
    publishedAt: '2026-04-18',
    createdAt: '2026-04-17',
    updatedAt: '2026-04-18',
  },
  {
    id: 'post-3',
    title: '10 Stunning Interior Ideas for Your New 3 BHK Flat',
    slug: '10-interior-ideas-3bhk-flat',
    excerpt: 'Transform your new 3 BHK apartment with these stunning, budget-friendly interior design ideas that blend modern aesthetics with Indian sensibilities.',
    content: `<h2>Embrace Open Plan Living</h2><p>Remove unnecessary walls between the living and dining area to create a spacious, airy feel. Use rugs and furniture placement to define zones naturally.</p><h2>Statement Lighting</h2><p>Install pendant lights over the dining table and LED strips under kitchen cabinets for a premium look at an affordable price.</p><h2>Maximize Balcony Space</h2><p>Turn your balcony into a cosy reading nook or herb garden with weather-resistant furniture and planters.</p>`,
    coverImage: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80',
    categoryId: 'cat-3',
    tagIds: ['tag-3'],
    author: 'Priya Kapoor',
    authorRole: 'Interior Designer',
    status: 'Published',
    featured: false,
    views: 653,
    readTime: 4,
    publishedAt: '2026-05-01',
    createdAt: '2026-04-30',
    updatedAt: '2026-05-01',
  },
  {
    id: 'post-4',
    title: 'Is Renting a Plot on Yamuna Expressway Worth It in 2026?',
    slug: 'renting-plot-yamuna-expressway-2026',
    excerpt: 'Plots on the Yamuna Expressway are attracting serious tenant and leaseholder attention. We break down the pros, cons, and rental potential of this location.',
    content: `<h2>Why Yamuna Expressway?</h2><p>The 165-km expressway connects Greater Noida to Agra and passes through the upcoming Jewar International Airport zone, making plots in this corridor extremely attractive.</p><h2>Infrastructure Catalyst</h2><p>The Jewar Airport, Film City, and the Medical Device Park are all expected to be operational by 2027–28, creating massive employment and demand for residential and commercial rental space nearby.</p><h2>Rental Considerations</h2><p>While the long-term outlook is very positive, tenants should verify land zoning approvals and lease term flexibilities before committing.</p>`,
    coverImage: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
    categoryId: 'cat-4',
    tagIds: ['tag-1', 'tag-4'],
    author: 'Surya Homes Editorial',
    authorRole: 'Property Expert',
    status: 'Draft',
    featured: false,
    views: 0,
    readTime: 6,
    publishedAt: null,
    createdAt: '2026-05-10',
    updatedAt: '2026-05-10',
  },
  {
    id: 'post-5',
    title: 'Rental Guide for First-Time Tenants in India 2026',
    slug: 'rental-guide-first-time-tenants-india-2026',
    excerpt: 'Everything you need to know about renting — eligibility, best locations, legal agreements, and tips to find the best rent deal for your dream home.',
    content: `<h2>Rental Eligibility Basics</h2><p>Most landlords look for a stable monthly income. Typically, your monthly rent should not exceed 30–40% of your net take-home salary.</p><h2>Security Deposit & Rent Agreements</h2><p>In Noida/Greater Noida, standard security deposits range from 1 to 2 months of rent. Ensure your rent agreement is registered and details all terms, maintenance charges, and notice periods.</p><h2>Tax Benefits (HRA)</h2><p>Salaried employees can claim tax exemption on House Rent Allowance (HRA) under Section 10(13A) of the Income Tax Act, significantly lowering taxable income.</p>`,
    coverImage: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80',
    categoryId: 'cat-1',
    tagIds: ['tag-5', 'tag-3'],
    author: 'Neha Agarwal',
    authorRole: 'Financial Advisor',
    status: 'Draft',
    featured: false,
    views: 0,
    readTime: 8,
    publishedAt: null,
    createdAt: '2026-05-15',
    updatedAt: '2026-05-15',
  },
];

// ─── Helper: slugify ───────────────────────────────────────────────────────────
export function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

// ─── Category CRUD ────────────────────────────────────────────────────────────
export function getCategories(): BlogCategory[] {
  if (typeof window === 'undefined') return DEFAULT_CATEGORIES;
  try {
    const d = localStorage.getItem(CATS_KEY);
    return d ? JSON.parse(d) : DEFAULT_CATEGORIES;
  } catch { return DEFAULT_CATEGORIES; }
}

export function saveCategories(cats: BlogCategory[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(CATS_KEY, JSON.stringify(cats));
}

export function addCategory(data: Omit<BlogCategory, 'id' | 'createdAt' | 'postCount'>): BlogCategory {
  const cats = getCategories();
  const newCat: BlogCategory = { ...data, id: 'cat-' + Date.now(), postCount: 0, createdAt: new Date().toISOString().slice(0, 10) };
  cats.push(newCat);
  saveCategories(cats);
  return newCat;
}

export function updateCategory(id: string, data: Partial<BlogCategory>): BlogCategory | null {
  const cats = getCategories();
  const i = cats.findIndex(c => c.id === id);
  if (i === -1) return null;
  cats[i] = { ...cats[i], ...data, id };
  saveCategories(cats);
  return cats[i];
}

export function deleteCategory(id: string): boolean {
  const cats = getCategories();
  const filtered = cats.filter(c => c.id !== id);
  if (filtered.length === cats.length) return false;
  saveCategories(filtered);
  return true;
}

// ─── Tag CRUD ─────────────────────────────────────────────────────────────────
export function getTags(): BlogTag[] {
  if (typeof window === 'undefined') return DEFAULT_TAGS;
  try {
    const d = localStorage.getItem(TAGS_KEY);
    return d ? JSON.parse(d) : DEFAULT_TAGS;
  } catch { return DEFAULT_TAGS; }
}

export function saveTags(tags: BlogTag[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(TAGS_KEY, JSON.stringify(tags));
}

export function addTag(data: Omit<BlogTag, 'id' | 'postCount'>): BlogTag {
  const tags = getTags();
  const newTag: BlogTag = { ...data, id: 'tag-' + Date.now(), postCount: 0 };
  tags.push(newTag);
  saveTags(tags);
  return newTag;
}

export function updateTag(id: string, data: Partial<BlogTag>): BlogTag | null {
  const tags = getTags();
  const i = tags.findIndex(t => t.id === id);
  if (i === -1) return null;
  tags[i] = { ...tags[i], ...data, id };
  saveTags(tags);
  return tags[i];
}

export function deleteTag(id: string): boolean {
  const tags = getTags();
  const filtered = tags.filter(t => t.id !== id);
  if (filtered.length === tags.length) return false;
  saveTags(filtered);
  return true;
}

// ─── Post CRUD ────────────────────────────────────────────────────────────────
export function getPosts(): BlogPost[] {
  if (typeof window === 'undefined') return DEFAULT_POSTS;
  try {
    const d = localStorage.getItem(POSTS_KEY);
    return d ? JSON.parse(d) : DEFAULT_POSTS;
  } catch { return DEFAULT_POSTS; }
}

export function savePosts(posts: BlogPost[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
}

export function addPost(data: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt' | 'views'>): BlogPost {
  const posts = getPosts();
  const now = new Date().toISOString().slice(0, 10);
  const newPost: BlogPost = { ...data, id: 'post-' + Date.now(), views: 0, createdAt: now, updatedAt: now };
  posts.unshift(newPost);
  savePosts(posts);
  return newPost;
}

export function updatePost(id: string, data: Partial<BlogPost>): BlogPost | null {
  const posts = getPosts();
  const i = posts.findIndex(p => p.id === id);
  if (i === -1) return null;
  posts[i] = { ...posts[i], ...data, id, updatedAt: new Date().toISOString().slice(0, 10) };
  savePosts(posts);
  return posts[i];
}

export function deletePost(id: string): boolean {
  const posts = getPosts();
  const filtered = posts.filter(p => p.id !== id);
  if (filtered.length === posts.length) return false;
  savePosts(filtered);
  return true;
}

export function initializeBlogStorage() {
  if (typeof window === 'undefined') return;
  if (!localStorage.getItem(POSTS_KEY)) localStorage.setItem(POSTS_KEY, JSON.stringify(DEFAULT_POSTS));
  if (!localStorage.getItem(CATS_KEY)) localStorage.setItem(CATS_KEY, JSON.stringify(DEFAULT_CATEGORIES));
  if (!localStorage.getItem(TAGS_KEY)) localStorage.setItem(TAGS_KEY, JSON.stringify(DEFAULT_TAGS));
}
