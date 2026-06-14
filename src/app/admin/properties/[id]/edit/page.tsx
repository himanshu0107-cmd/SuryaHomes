'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Image from 'next/image';
import { updateProperty, getPropertyById, initializeStorage } from '@/lib/adminData';
import { ChevronLeft, Plus, X } from 'lucide-react';
import type { AdminProperty } from '@/lib/adminData';

export default function EditPropertyPage() {
  const router = useRouter();
  const params = useParams();
  const propertyId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const [formData, setFormData] = useState<Omit<AdminProperty, 'id'> | null>(null);
  const [amenityInput, setAmenityInput] = useState('');
  const [imageInput, setImageInput] = useState('');
  const [imagePreviewError, setImagePreviewError] = useState(false);

  const propertyTypes = ['Flat', 'Villa', 'House', 'Plot', 'Commercial', 'PG'];
  const commonAmenities = ['Parking', 'Gym', 'Pool', 'Security', 'Garden', 'Elevator', 'Club House', 'Power Backup'];

  // Load property data
  useEffect(() => {
    initializeStorage();
    const property = getPropertyById(propertyId);

    if (property) {
      const { id, ...rest } = property;
      setFormData(rest);
    } else {
      showToast('Property not found', 'error');
      setTimeout(() => router.push('/admin/properties'), 1500);
    }

    setLoading(false);
  }, [propertyId, router]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    if (!formData) return;

    const { name, value, type } = e.target;
    setFormData(prev => prev ? {
      ...prev,
      [name]: type === 'number' ? (value ? parseInt(value) : 0) : value,
    } : null);
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!formData) return;

    const { name, checked } = e.target;
    setFormData(prev => prev ? {
      ...prev,
      [name]: checked,
    } : null);
  };

  const addAmenity = (amenity: string = amenityInput) => {
    if (!formData || !amenity.trim()) return;

    if (!formData.amenities.includes(amenity.trim())) {
      setFormData(prev => prev ? {
        ...prev,
        amenities: [...prev.amenities, amenity.trim()],
      } : null);
      setAmenityInput('');
    }
  };

  const removeAmenity = (amenity: string) => {
    if (!formData) return;

    setFormData(prev => prev ? {
      ...prev,
      amenities: prev.amenities.filter(a => a !== amenity),
    } : null);
  };

  const addImage = (url: string = imageInput) => {
    if (!formData || !url.trim()) return;

    if (!formData.images.includes(url.trim())) {
      setFormData(prev => prev ? {
        ...prev,
        images: [...prev.images, url.trim()],
      } : null);
      setImageInput('');
    }
  };

  const removeImage = (url: string) => {
    if (!formData) return;

    setFormData(prev => prev ? {
      ...prev,
      images: prev.images.filter(img => img !== url),
    } : null);
  };

  const validateForm = () => {
    if (!formData) return false;

    if (!formData.title.trim()) {
      showToast('Title is required', 'error');
      return false;
    }
    if (!formData.price.trim()) {
      showToast('Price is required', 'error');
      return false;
    }
    if (!formData.location.trim()) {
      showToast('Location is required', 'error');
      return false;
    }
    if (!formData.imageUrl.trim()) {
      showToast('Main image URL is required', 'error');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData || !validateForm()) {
      return;
    }

    setSaving(true);
    try {
      updateProperty(propertyId, formData);
      showToast('Property updated successfully!', 'success');
      setTimeout(() => {
        router.push('/admin/properties');
      }, 1000);
    } catch (error) {
      showToast('Failed to update property', 'error');
    }
    setSaving(false);
  };

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  if (loading || !formData) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2" style={{ borderColor: '#C9A84C' }}></div>
          <p className="mt-2 text-gray-600">Loading property...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* ── HEADER ── */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => router.back()}
          className="p-2 rounded-lg transition-colors"
          style={{ background: '#F1F3F8', color: '#4A5568' }}>
          <ChevronLeft size={20} />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Edit Property</h1>
          <p className="text-gray-600 mt-1">Update the property details</p>
        </div>
      </div>

      {/* ── FORM ── */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* ── BASIC INFO ── */}
        <div
          className="rounded-xl p-6 shadow-sm border"
          style={{
            background: '#FFFFFF',
            borderColor: '#E2E6F0',
          }}>
          <h2 className="text-xl font-bold text-gray-900 mb-6">Basic Information</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Title */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Property Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="e.g., 3 BHK Premium Apartment"
                className="w-full px-4 py-2.5 border rounded-lg focus:outline-none transition-colors"
                style={{ borderColor: '#E2E6F0' }}
                disabled={saving}
              />
            </div>

            {/* Type */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Type *</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 border rounded-lg focus:outline-none transition-colors"
                style={{ borderColor: '#E2E6F0' }}
                disabled={saving}>
                {propertyTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {/* Status */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Status *</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 border rounded-lg focus:outline-none transition-colors"
                style={{ borderColor: '#E2E6F0' }}
                disabled={saving}>
                <option value="Available">Available</option>
                <option value="Rented">Rented</option>
              </select>
            </div>

            {/* Price */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Price (e.g., ₹75 L) *
              </label>
              <input
                type="text"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                placeholder="₹50 L"
                className="w-full px-4 py-2.5 border rounded-lg focus:outline-none transition-colors"
                style={{ borderColor: '#E2E6F0' }}
                disabled={saving}
              />
            </div>

            {/* Price Label */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Price Label (Full)
              </label>
              <input
                type="text"
                name="priceLabel"
                value={formData.priceLabel}
                onChange={handleInputChange}
                placeholder="₹50 Lakh"
                className="w-full px-4 py-2.5 border rounded-lg focus:outline-none transition-colors"
                style={{ borderColor: '#E2E6F0' }}
                disabled={saving}
              />
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Location *
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                placeholder="e.g., Sector 150, Greater Noida"
                className="w-full px-4 py-2.5 border rounded-lg focus:outline-none transition-colors"
                style={{ borderColor: '#E2E6F0' }}
                disabled={saving}
              />
            </div>

            {/* City */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">City</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                placeholder="e.g., Greater Noida"
                className="w-full px-4 py-2.5 border rounded-lg focus:outline-none transition-colors"
                style={{ borderColor: '#E2E6F0' }}
                disabled={saving}
              />
            </div>

            {/* Bedrooms */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Bedrooms</label>
              <input
                type="number"
                name="bedrooms"
                value={formData.bedrooms}
                onChange={handleInputChange}
                min="0"
                className="w-full px-4 py-2.5 border rounded-lg focus:outline-none transition-colors"
                style={{ borderColor: '#E2E6F0' }}
                disabled={saving}
              />
            </div>

            {/* Bathrooms */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Bathrooms</label>
              <input
                type="number"
                name="bathrooms"
                value={formData.bathrooms}
                onChange={handleInputChange}
                min="0"
                className="w-full px-4 py-2.5 border rounded-lg focus:outline-none transition-colors"
                style={{ borderColor: '#E2E6F0' }}
                disabled={saving}
              />
            </div>

            {/* Area */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Area (e.g., 1200 sq ft)
              </label>
              <input
                type="text"
                name="area"
                value={formData.area}
                onChange={handleInputChange}
                placeholder="1200 sq ft"
                className="w-full px-4 py-2.5 border rounded-lg focus:outline-none transition-colors"
                style={{ borderColor: '#E2E6F0' }}
                disabled={saving}
              />
            </div>

            {/* Listed Date */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Listed Date</label>
              <input
                type="date"
                name="listedDate"
                value={formData.listedDate}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 border rounded-lg focus:outline-none transition-colors"
                style={{ borderColor: '#E2E6F0' }}
                disabled={saving}
              />
            </div>

            {/* Featured */}
            <div className="flex items-center">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="featured"
                  checked={formData.featured}
                  onChange={handleCheckboxChange}
                  className="w-5 h-5 rounded"
                  disabled={saving}
                />
                <span className="font-semibold text-gray-900">Mark as Featured</span>
              </label>
            </div>
          </div>

          {/* Description */}
          <div className="mt-6">
            <label className="block text-sm font-semibold text-gray-900 mb-2">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Property description..."
              rows={4}
              className="w-full px-4 py-2.5 border rounded-lg focus:outline-none transition-colors"
              style={{ borderColor: '#E2E6F0' }}
              disabled={saving}
            />
          </div>
        </div>

        {/* ── IMAGES ── */}
        <div
          className="rounded-xl p-6 shadow-sm border"
          style={{
            background: '#FFFFFF',
            borderColor: '#E2E6F0',
          }}>
          <h2 className="text-xl font-bold text-gray-900 mb-6">Images</h2>

          {/* Main Image */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Main Image URL *
            </label>
            <input
              type="text"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleInputChange}
              placeholder="https://example.com/image.jpg"
              className="w-full px-4 py-2.5 border rounded-lg focus:outline-none transition-colors mb-3"
              style={{ borderColor: '#E2E6F0' }}
              disabled={saving}
            />

            {/* Image Preview */}
            {formData.imageUrl && !imagePreviewError && (
              <div className="relative w-32 h-32 rounded-lg overflow-hidden" style={{ background: '#F1F3F8' }}>
                <Image
                  src={formData.imageUrl}
                  alt="Preview"
                  fill
                  className="object-cover"
                  onError={() => setImagePreviewError(true)}
                />
              </div>
            )}
            {imagePreviewError && (
              <p className="text-red-600 text-sm">Failed to load image preview</p>
            )}
          </div>

          {/* Additional Images */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">Gallery Images</label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={imageInput}
                onChange={(e) => setImageInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (addImage(), e.preventDefault())}
                placeholder="Add image URL..."
                className="flex-1 px-4 py-2.5 border rounded-lg focus:outline-none transition-colors"
                style={{ borderColor: '#E2E6F0' }}
                disabled={saving}
              />
              <button
                type="button"
                onClick={() => addImage()}
                className="px-4 py-2.5 rounded-lg font-semibold text-white transition-all"
                style={{ background: '#C9A84C' }}
                disabled={saving}>
                <Plus size={20} />
              </button>
            </div>

            {/* Image List */}
            {formData.images.length > 0 && (
              <div className="space-y-2">
                {formData.images.map((img, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 rounded-lg"
                    style={{ background: '#F1F3F8' }}>
                    <span className="text-sm text-gray-700 truncate">{img}</span>
                    <button
                      type="button"
                      onClick={() => removeImage(img)}
                      className="p-1 rounded hover:bg-red-100"
                      disabled={saving}>
                      <X size={16} className="text-red-600" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ── AMENITIES ── */}
        <div
          className="rounded-xl p-6 shadow-sm border"
          style={{
            background: '#FFFFFF',
            borderColor: '#E2E6F0',
          }}>
          <h2 className="text-xl font-bold text-gray-900 mb-6">Amenities</h2>

          {/* Quick Add */}
          <div className="mb-6">
            <p className="text-sm font-medium text-gray-700 mb-3">Quick Add:</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {commonAmenities.map(amenity => (
                <button
                  key={amenity}
                  type="button"
                  onClick={() => addAmenity(amenity)}
                  disabled={formData.amenities.includes(amenity) || saving}
                  className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                  style={{
                    background: formData.amenities.includes(amenity)
                      ? '#C9A84C'
                      : 'rgba(201, 168, 76, 0.1)',
                    color: formData.amenities.includes(amenity) ? '#FFFFFF' : '#8B6F47',
                  }}>
                  {amenity}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Add */}
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={amenityInput}
              onChange={(e) => setAmenityInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (addAmenity(), e.preventDefault())}
              placeholder="Add custom amenity..."
              className="flex-1 px-4 py-2.5 border rounded-lg focus:outline-none transition-colors"
              style={{ borderColor: '#E2E6F0' }}
              disabled={saving}
            />
            <button
              type="button"
              onClick={() => addAmenity()}
              className="px-4 py-2.5 rounded-lg font-semibold text-white transition-all"
              style={{ background: '#C9A84C' }}
              disabled={saving}>
              <Plus size={20} />
            </button>
          </div>

          {/* Amenities List */}
          {formData.amenities.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {formData.amenities.map(amenity => (
                <div
                  key={amenity}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg"
                  style={{ background: 'rgba(201, 168, 76, 0.1)' }}>
                  <span className="text-gray-900 font-medium">{amenity}</span>
                  <button
                    type="button"
                    onClick={() => removeAmenity(amenity)}
                    className="transition-colors"
                    disabled={saving}>
                    <X size={16} className="text-gray-600 hover:text-red-600" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── CONTACT INFO ── */}
        <div
          className="rounded-xl p-6 shadow-sm border"
          style={{
            background: '#FFFFFF',
            borderColor: '#E2E6F0',
          }}>
          <h2 className="text-xl font-bold text-gray-900 mb-6">Contact Information</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Contact Phone */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Contact Phone</label>
              <input
                type="tel"
                name="contactPhone"
                value={formData.contactPhone}
                onChange={handleInputChange}
                placeholder="+91 9876543210"
                className="w-full px-4 py-2.5 border rounded-lg focus:outline-none transition-colors"
                style={{ borderColor: '#E2E6F0' }}
                disabled={saving}
              />
            </div>

            {/* Contact WhatsApp */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">WhatsApp Number</label>
              <input
                type="tel"
                name="contactWhatsApp"
                value={formData.contactWhatsApp}
                onChange={handleInputChange}
                placeholder="+91 9876543210"
                className="w-full px-4 py-2.5 border rounded-lg focus:outline-none transition-colors"
                style={{ borderColor: '#E2E6F0' }}
                disabled={saving}
              />
            </div>

            {/* Agent Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Agent Name</label>
              <input
                type="text"
                name="agent"
                value={formData.agent || ''}
                onChange={handleInputChange}
                placeholder="Agent name"
                className="w-full px-4 py-2.5 border rounded-lg focus:outline-none transition-colors"
                style={{ borderColor: '#E2E6F0' }}
                disabled={saving}
              />
            </div>

            {/* Agent Phone */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Agent Phone</label>
              <input
                type="tel"
                name="agentPhone"
                value={formData.agentPhone || ''}
                onChange={handleInputChange}
                placeholder="+91 9876543210"
                className="w-full px-4 py-2.5 border rounded-lg focus:outline-none transition-colors"
                style={{ borderColor: '#E2E6F0' }}
                disabled={saving}
              />
            </div>
          </div>
        </div>

        {/* ── FORM ACTIONS ── */}
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="flex-1 px-6 py-3 rounded-lg font-semibold transition-all"
            style={{
              background: '#F1F3F8',
              color: '#4A5568',
            }}
            disabled={saving}>
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 px-6 py-3 rounded-lg font-semibold text-white transition-all"
            style={{
              background: '#C9A84C',
              opacity: saving ? 0.7 : 1,
            }}
            disabled={saving}>
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>

      {/* ── TOAST ── */}
      {toast && (
        <div
          className="fixed bottom-4 right-4 px-6 py-3 rounded-lg text-white font-semibold shadow-lg transition-all"
          style={{
            background: toast.type === 'success' ? '#22c55e' : '#ef4444',
          }}>
          {toast.message}
        </div>
      )}
    </div>
  );
}
