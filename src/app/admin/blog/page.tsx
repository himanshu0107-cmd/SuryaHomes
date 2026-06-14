'use client';
import React, { useState, useEffect } from 'react';
import { 
  BlogPost, BlogCategory, BlogTag, BlogStatus,
  getPosts, getCategories, getTags, 
  addPost, updatePost, deletePost,
  addCategory, updateCategory, deleteCategory,
  addTag, updateTag, deleteTag,
  initializeBlogStorage 
} from '@/lib/blogData';

export default function AdminBlogPage() {
  const [activeTab, setActiveTab] = useState<'posts' | 'categories' | 'tags'>('posts');
  
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [tags, setTags] = useState<BlogTag[]>([]);

  const [showPostModal, setShowPostModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showTagModal, setShowTagModal] = useState(false);
  
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [editingCategory, setEditingCategory] = useState<BlogCategory | null>(null);
  const [editingTag, setEditingTag] = useState<BlogTag | null>(null);

  useEffect(() => {
    initializeBlogStorage();
    refreshData();
  }, []);

  const refreshData = () => {
    setPosts(getPosts());
    setCategories(getCategories());
    setTags(getTags());
  };

  const handleEditPost = (post: BlogPost) => {
    setEditingPost(post);
    setShowPostModal(true);
  };

  const handleEditCategory = (cat: BlogCategory) => {
    setEditingCategory(cat);
    setShowCategoryModal(true);
  };

  const handleEditTag = (tag: BlogTag) => {
    setEditingTag(tag);
    setShowTagModal(true);
  };

  const handleSavePost = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      title: formData.get('title') as string,
      slug: formData.get('slug') as string,
      excerpt: formData.get('excerpt') as string,
      content: formData.get('content') as string,
      coverImage: formData.get('coverImage') as string,
      categoryId: formData.get('categoryId') as string,
      tagIds: [],
      author: formData.get('author') as string,
      authorRole: formData.get('authorRole') as string,
      status: formData.get('status') as BlogStatus,
      featured: formData.get('featured') === 'on',
      readTime: parseInt(formData.get('readTime') as string) || 5,
      publishedAt: formData.get('status') === 'Published' ? new Date().toISOString().slice(0, 10) : null,
    };
    
    if (editingPost) {
      updatePost(editingPost.id, data);
    } else {
      addPost(data as any);
    }
    setShowPostModal(false);
    setEditingPost(null);
    refreshData();
  };

  const handleSaveCategory = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      slug: formData.get('slug') as string,
      description: formData.get('description') as string,
      color: formData.get('color') as string,
    };
    
    if (editingCategory) {
      updateCategory(editingCategory.id, data);
    } else {
      addCategory(data as any);
    }
    setShowCategoryModal(false);
    setEditingCategory(null);
    refreshData();
  };

  const handleSaveTag = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      slug: formData.get('slug') as string,
      color: formData.get('color') as string,
    };
    
    if (editingTag) {
      updateTag(editingTag.id, data);
    } else {
      addTag(data as any);
    }
    setShowTagModal(false);
    setEditingTag(null);
    refreshData();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 24, fontWeight: 700, color: '#0A1628', margin: 0 }}>
          Blog Management
        </h1>
        <div style={{ display: 'flex', gap: 10 }}>
          <button 
            onClick={() => setActiveTab('posts')}
            style={{ 
              padding: '8px 16px', borderRadius: 8, fontFamily: "'Poppins',sans-serif", fontSize: 14, fontWeight: 600, cursor: 'pointer',
              background: activeTab === 'posts' ? '#0A1628' : 'white',
              color: activeTab === 'posts' ? 'white' : '#0A1628',
              border: '1px solid #0A1628'
            }}
          >Posts</button>
          <button 
            onClick={() => setActiveTab('categories')}
            style={{ 
              padding: '8px 16px', borderRadius: 8, fontFamily: "'Poppins',sans-serif", fontSize: 14, fontWeight: 600, cursor: 'pointer',
              background: activeTab === 'categories' ? '#0A1628' : 'white',
              color: activeTab === 'categories' ? 'white' : '#0A1628',
              border: '1px solid #0A1628'
            }}
          >Categories</button>
          <button 
            onClick={() => setActiveTab('tags')}
            style={{ 
              padding: '8px 16px', borderRadius: 8, fontFamily: "'Poppins',sans-serif", fontSize: 14, fontWeight: 600, cursor: 'pointer',
              background: activeTab === 'tags' ? '#0A1628' : 'white',
              color: activeTab === 'tags' ? 'white' : '#0A1628',
              border: '1px solid #0A1628'
            }}
          >Tags</button>
        </div>
      </div>

      <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
        {activeTab === 'posts' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 18, fontWeight: 600, margin: 0 }}>All Posts</h2>
              <button 
                onClick={() => { setEditingPost(null); setShowPostModal(true); }}
                style={{ padding: '8px 16px', borderRadius: 8, background: '#C9A84C', color: '#0A1628', border: 'none', fontFamily: "'Poppins',sans-serif", fontWeight: 600, cursor: 'pointer' }}>
                + Add New Post
              </button>
            </div>
            
            <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: "'Poppins',sans-serif", fontSize: 14 }}>
              <thead>
                <tr style={{ background: '#f8f9fc', borderBottom: '2px solid #e2e8f0', textAlign: 'left' }}>
                  <th style={{ padding: 12, color: '#64748b' }}>Title</th>
                  <th style={{ padding: 12, color: '#64748b' }}>Status</th>
                  <th style={{ padding: 12, color: '#64748b' }}>Author</th>
                  <th style={{ padding: 12, color: '#64748b' }}>Date</th>
                  <th style={{ padding: 12, color: '#64748b', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map(post => (
                  <tr key={post.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                    <td style={{ padding: 12, fontWeight: 500, color: '#0A1628' }}>{post.title}</td>
                    <td style={{ padding: 12 }}>
                      <span style={{ 
                        padding: '4px 8px', borderRadius: 12, fontSize: 12, fontWeight: 600,
                        background: post.status === 'Published' ? '#dcfce7' : '#f1f5f9',
                        color: post.status === 'Published' ? '#166534' : '#475569'
                      }}>
                        {post.status}
                      </span>
                    </td>
                    <td style={{ padding: 12 }}>{post.author}</td>
                    <td style={{ padding: 12 }}>{post.createdAt}</td>
                    <td style={{ padding: 12, textAlign: 'right' }}>
                      <button 
                        onClick={() => handleEditPost(post)}
                        style={{ background: 'none', border: 'none', color: '#3b82f6', cursor: 'pointer', marginRight: 10 }}>Edit</button>
                      <button 
                        onClick={() => {
                          if (confirm('Delete post?')) {
                            deletePost(post.id);
                            refreshData();
                          }
                        }}
                        style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}
                      >Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'categories' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 18, fontWeight: 600, margin: 0 }}>Categories</h2>
              <button 
                onClick={() => { setEditingCategory(null); setShowCategoryModal(true); }}
                style={{ padding: '8px 16px', borderRadius: 8, background: '#C9A84C', color: '#0A1628', border: 'none', fontFamily: "'Poppins',sans-serif", fontWeight: 600, cursor: 'pointer' }}>
                + Add Category
              </button>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: "'Poppins',sans-serif", fontSize: 14 }}>
              <thead>
                <tr style={{ background: '#f8f9fc', borderBottom: '2px solid #e2e8f0', textAlign: 'left' }}>
                  <th style={{ padding: 12, color: '#64748b' }}>Name</th>
                  <th style={{ padding: 12, color: '#64748b' }}>Description</th>
                  <th style={{ padding: 12, color: '#64748b' }}>Posts</th>
                  <th style={{ padding: 12, color: '#64748b', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map(cat => (
                  <tr key={cat.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                    <td style={{ padding: 12, fontWeight: 600, color: cat.color }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 12, height: 12, borderRadius: '50%', background: cat.color }} />
                        {cat.name}
                      </div>
                    </td>
                    <td style={{ padding: 12 }}>{cat.description}</td>
                    <td style={{ padding: 12 }}>{cat.postCount}</td>
                    <td style={{ padding: 12, textAlign: 'right' }}>
                      <button 
                        onClick={() => handleEditCategory(cat)}
                        style={{ background: 'none', border: 'none', color: '#3b82f6', cursor: 'pointer', marginRight: 10 }}>Edit</button>
                      <button 
                        onClick={() => {
                          if (confirm('Delete category?')) {
                            deleteCategory(cat.id);
                            refreshData();
                          }
                        }}
                        style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}
                      >Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'tags' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 18, fontWeight: 600, margin: 0 }}>Tags</h2>
              <button 
                onClick={() => { setEditingTag(null); setShowTagModal(true); }}
                style={{ padding: '8px 16px', borderRadius: 8, background: '#C9A84C', color: '#0A1628', border: 'none', fontFamily: "'Poppins',sans-serif", fontWeight: 600, cursor: 'pointer' }}>
                + Add Tag
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {tags.map(tag => (
                <div key={tag.id} style={{ 
                  display: 'flex', alignItems: 'center', gap: 8, padding: '8px 16px', 
                  borderRadius: 20, border: `1px solid ${tag.color}`, background: `${tag.color}15` 
                }}>
                  <span style={{ color: tag.color, fontWeight: 600, fontSize: 14 }}>#{tag.name}</span>
                  <span style={{ fontSize: 12, color: '#64748b' }}>({tag.postCount})</span>
                  <button 
                    onClick={() => handleEditTag(tag)}
                    style={{ background: 'none', border: 'none', color: '#3b82f6', cursor: 'pointer', padding: 0, marginLeft: 4, fontSize: 12 }}>✎</button>
                  <button 
                    onClick={() => {
                      if (confirm('Delete tag?')) {
                        deleteTag(tag.id);
                        refreshData();
                      }
                    }}
                    style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: 0, marginLeft: 4, fontWeight: 'bold' }}
                  >×</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Post Modal */}
      {showPostModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }} onClick={() => setShowPostModal(false)}>
          <div style={{ background: 'white', borderRadius: 16, padding: 32, maxWidth: 600, width: '90%', maxHeight: '90vh', overflow: 'auto' }} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 24 }}>{editingPost ? 'Edit Post' : 'Add New Post'}</h2>
            <form onSubmit={handleSavePost}>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Title</label>
                <input name="title" defaultValue={editingPost?.title} required style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 14 }} />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Slug</label>
                <input name="slug" defaultValue={editingPost?.slug} required style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 14 }} />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Excerpt</label>
                <textarea name="excerpt" defaultValue={editingPost?.excerpt} required rows={3} style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 14, fontFamily: 'inherit' }} />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Content</label>
                <textarea name="content" defaultValue={editingPost?.content} required rows={6} style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 14, fontFamily: 'inherit' }} />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Cover Image URL</label>
                <input name="coverImage" defaultValue={editingPost?.coverImage} required style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 14 }} />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Category</label>
                <select name="categoryId" defaultValue={editingPost?.categoryId} required style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 14 }}>
                  {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                </select>
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Author</label>
                <input name="author" defaultValue={editingPost?.author || 'Admin'} required style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 14 }} />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Author Role</label>
                <input name="authorRole" defaultValue={editingPost?.authorRole || 'Editor'} required style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 14 }} />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Read Time (minutes)</label>
                <input name="readTime" type="number" defaultValue={editingPost?.readTime || 5} required style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 14 }} />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Status</label>
                <select name="status" defaultValue={editingPost?.status || 'Draft'} style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 14 }}>
                  <option value="Draft">Draft</option>
                  <option value="Published">Published</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>
              <div style={{ marginBottom: 24 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                  <input name="featured" type="checkbox" defaultChecked={editingPost?.featured} />
                  <span style={{ fontWeight: 600, fontSize: 14 }}>Featured Post</span>
                </label>
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button type="submit" style={{ flex: 1, padding: '12px', borderRadius: 8, background: '#C9A84C', color: '#0A1628', border: 'none', fontWeight: 700, cursor: 'pointer' }}>Save</button>
                <button type="button" onClick={() => setShowPostModal(false)} style={{ flex: 1, padding: '12px', borderRadius: 8, background: '#f1f5f9', color: '#64748b', border: 'none', fontWeight: 700, cursor: 'pointer' }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Category Modal */}
      {showCategoryModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }} onClick={() => setShowCategoryModal(false)}>
          <div style={{ background: 'white', borderRadius: 16, padding: 32, maxWidth: 500, width: '90%' }} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 24 }}>{editingCategory ? 'Edit Category' : 'Add New Category'}</h2>
            <form onSubmit={handleSaveCategory}>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Name</label>
                <input name="name" defaultValue={editingCategory?.name} required style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 14 }} />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Slug</label>
                <input name="slug" defaultValue={editingCategory?.slug} required style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 14 }} />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Description</label>
                <textarea name="description" defaultValue={editingCategory?.description} required rows={3} style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 14, fontFamily: 'inherit' }} />
              </div>
              <div style={{ marginBottom: 24 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Color</label>
                <input name="color" type="color" defaultValue={editingCategory?.color || '#C9A84C'} required style={{ width: '100%', height: 40, borderRadius: 8, border: '1px solid #e2e8f0', cursor: 'pointer' }} />
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button type="submit" style={{ flex: 1, padding: '12px', borderRadius: 8, background: '#C9A84C', color: '#0A1628', border: 'none', fontWeight: 700, cursor: 'pointer' }}>Save</button>
                <button type="button" onClick={() => setShowCategoryModal(false)} style={{ flex: 1, padding: '12px', borderRadius: 8, background: '#f1f5f9', color: '#64748b', border: 'none', fontWeight: 700, cursor: 'pointer' }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Tag Modal */}
      {showTagModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }} onClick={() => setShowTagModal(false)}>
          <div style={{ background: 'white', borderRadius: 16, padding: 32, maxWidth: 400, width: '90%' }} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 24 }}>{editingTag ? 'Edit Tag' : 'Add New Tag'}</h2>
            <form onSubmit={handleSaveTag}>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Name</label>
                <input name="name" defaultValue={editingTag?.name} required style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 14 }} />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Slug</label>
                <input name="slug" defaultValue={editingTag?.slug} required style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 14 }} />
              </div>
              <div style={{ marginBottom: 24 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Color</label>
                <input name="color" type="color" defaultValue={editingTag?.color || '#3B82F6'} required style={{ width: '100%', height: 40, borderRadius: 8, border: '1px solid #e2e8f0', cursor: 'pointer' }} />
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button type="submit" style={{ flex: 1, padding: '12px', borderRadius: 8, background: '#C9A84C', color: '#0A1628', border: 'none', fontWeight: 700, cursor: 'pointer' }}>Save</button>
                <button type="button" onClick={() => setShowTagModal(false)} style={{ flex: 1, padding: '12px', borderRadius: 8, background: '#f1f5f9', color: '#64748b', border: 'none', fontWeight: 700, cursor: 'pointer' }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
