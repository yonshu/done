'use client';

import { useState, useEffect } from 'react';
import { FiX } from 'react-icons/fi';

interface EditLocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  location: Location;
  onSuccess: (updatedLocation: Location) => void;
}

interface Location {
  id: string;
  city: { id: string; name: string };
  title: string;
  madeBy: string;
  architectural: string;
  yearOfProd: string;
  architecturalStyle: string;
  originalUse: string;
  todaysUse: string;
  imageUrl: string;
  additionalImages: string[];
  description: string;
  detailed?: string;
  source?: string[];
  createdAt: string;
}

export default function EditLocationModal({ isOpen, onClose, location, onSuccess }: EditLocationModalProps) {
  const [formData, setFormData] = useState({
    city: location.city.id,
    title: location.title,
    madeBy: location.madeBy,
    architectural: location.architectural,
    yearOfProd: location.yearOfProd,
    architecturalStyle: location.architecturalStyle,
    originalUse: location.originalUse,
    todaysUse: location.todaysUse,
    imageUrl: location.imageUrl,
    additionalImages: location.additionalImages,
    description: location.description,
    detailed: location.detailed || '',
    source: location.source || [],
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
      const response = await fetch(`/api/locations/${location.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      const updatedLocation = await response.json();
      onSuccess(updatedLocation);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lokasyon güncellenirken hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center border-b p-4">
          <h2 className="text-xl font-semibold">Lokasyonu Düzenle</h2>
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

            {/* Diğer form alanları... (AddLocationModal'daki gibi devam eder) */}
            {/* ... */}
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
              {loading ? 'Güncelleniyor...' : 'Güncelle'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}