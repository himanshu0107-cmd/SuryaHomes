'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { getPosts, getCategories } from '@/lib/blogData';

interface BlogSectionProps {
  isDark?: boolean;
}

export default function BlogSection({ isDark = false }: BlogSectionProps) {
  const posts = getPosts().filter(p => p.status === 'Published').slice(0, 3);
  const categories = getCategories();

  return (
    <section id="blog" style={{ padding: '80px 20px', background: isDark ? '#0A1628' : '#F8F9FC' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div className="section-pill" style={{ display: 'inline-flex', marginBottom: 16 }}>✦ Blog & Insights</div>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: 'clamp(32px,5vw,48px)', color: isDark ? 'white' : '#0A1628', marginBottom: 16 }}>
            Latest <span className="text-gold-gradient">Real Estate</span> News
          </h2>
          <p style={{ color: isDark ? 'rgba(255,255,255,0.6)' : '#64748b', fontSize: 18, maxWidth: 600, margin: '0 auto' }}>
            Expert tips, market trends, and property insights to help you make informed decisions
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
          {posts.map((post, i) => {
            const category = categories.find(c => c.id === post.categoryId);
            return (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -8 }}
                style={{
                  background: isDark ? '#0F1E35' : 'white',
                  borderRadius: 16,
                  overflow: 'hidden',
                  boxShadow: isDark ? '0 8px 32px rgba(0,0,0,0.3)' : '0 4px 20px rgba(0,0,0,0.08)',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
              >
                <div style={{ position: 'relative', height: 200, overflow: 'hidden' }}>
                  <img src={post.coverImage} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  {category && (
                    <div style={{
                      position: 'absolute', top: 16, left: 16,
                      padding: '6px 12px', borderRadius: 20,
                      background: category.color,
                      color: 'white',
                      fontFamily: "'Poppins',sans-serif",
                      fontSize: 12, fontWeight: 600
                    }}>
                      {category.name}
                    </div>
                  )}
                </div>
                <div style={{ padding: 24 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12, fontSize: 13, color: isDark ? 'rgba(255,255,255,0.5)' : '#64748b' }}>
                    <span>{post.author}</span>
                    <span>•</span>
                    <span>{post.readTime} min read</span>
                    <span>•</span>
                    <span>{post.publishedAt}</span>
                  </div>
                  <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 20, color: isDark ? 'white' : '#0A1628', marginBottom: 12, lineHeight: 1.4 }}>
                    {post.title}
                  </h3>
                  <p style={{ color: isDark ? 'rgba(255,255,255,0.6)' : '#64748b', fontSize: 15, lineHeight: 1.6, marginBottom: 16 }}>
                    {post.excerpt}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#C9A84C', fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 14 }}>
                    Read More →
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <button style={{
            padding: '14px 32px', borderRadius: 12,
            background: 'linear-gradient(135deg,#C9A84C,#E4C46A)',
            color: '#0A1628', border: 'none',
            fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 16,
            cursor: 'pointer', boxShadow: '0 4px 16px rgba(201,168,76,0.3)'
          }}>
            View All Articles
          </button>
        </div>
      </div>
    </section>
  );
}
