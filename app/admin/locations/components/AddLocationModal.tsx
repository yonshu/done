'use client';

import { useEffect, useState } from 'react';
import { FiX } from 'react-icons/fi';

interface AddLocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function AddLocationModal({ isOpen, onClose, onSuccess }: AddLocationModalProps) {
  const [formData, setFormData] = useState({
    city: '',
    title: '',
    madeBy: '',
    architectural: '',
    yearOfProd: '',
    architecturalStyle: '',
    originalUse: '',
    todaysUse: '',
    imageUrl: '',
    additionalImages: [] as string[],
    description: '',
    detailed: '',
    source: [] as string[],
  });
  const [cities, setCities] = useState<{id: string, name: string}[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      fetchCities();
    }
  }, [isOpen]);

  const fetchCities = async () => {
    try {
      const response = await fetch('/api/cities');
      if (!response.ok) throw new Error('Şehirler getirilemedi');
      setCities(await response.json());
    } catch (err) {
      console.error('Şehirler yüklenirken hata:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/locations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lokasyon eklenirken hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center border-b p-4">
          <h2 className="text-xl font-semibold">Yeni Lokasyon Ekle</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <FiX className="h-6 w-6" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Şehir Seçimi */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Şehir*</label>
              <select
                required
                value={formData.city}
                onChange={(e) => setFormData({...formData, city: e.target.value})}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Seçiniz</option>
                {cities.map((city) => (
                  <option key={city.id} value={city.id}>{city.name}</option>
                ))}
              </select>
            </div>

            {/* Başlık */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Başlık*</label>
              <input
                required
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Mimar */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mimar*</label>
              <input
                required
                type="text"
                value={formData.madeBy}
                onChange={(e) => setFormData({...formData, madeBy: e.target.value})}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Mimari */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mimari*</label>
              <input
                required
                type="text"
                value={formData.architectural}
                onChange={(e) => setFormData({...formData, architectural: e.target.value})}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Yapım Yılı */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Yapım Yılı*</label>
              <input
                required
                type="text"
                value={formData.yearOfProd}
                onChange={(e) => setFormData({...formData, yearOfProd: e.target.value})}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Mimari Stil */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mimari Stil*</label>
              <input
                required
                type="text"
                value={formData.architecturalStyle}
                onChange={(e) => setFormData({...formData, architecturalStyle: e.target.value})}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Orijinal Kullanım */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Orijinal Kullanım*</label>
              <input
                required
                type="text"
                value={formData.originalUse}
                onChange={(e) => setFormData({...formData, originalUse: e.target.value})}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Güncel Kullanım */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Güncel Kullanım*</label>
              <input
                required
                type="text"
                value={formData.todaysUse}
                onChange={(e) => setFormData({...formData, todaysUse: e.target.value})}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Ana Resim URL */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Ana Resim URL*</label>
              <input
                required
                type="text"
                value={formData.imageUrl}
                onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Açıklama */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Açıklama*</label>
              <textarea
                required
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
              />
            </div>

            {/* Detaylı Bilgi */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Detaylı Bilgi</label>
              <textarea
                value={formData.detailed || ''}
                onChange={(e) => setFormData({...formData, detailed: e.target.value})}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={5}
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              İptal
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 disabled:bg-blue-400"
            >
              {loading ? 'Kaydediliyor...' : 'Kaydet'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}