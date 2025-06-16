'use client';

import { FiEdit2, FiTrash2, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { useEffect, useState } from 'react';
import EditLocationModal from './EditLocationModal';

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

interface LocationTableProps {
  filters: {
    city: string;
  };
}

export default function LocationTable({ filters }: LocationTableProps) {
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});

  // Verileri çekme işlemi
  useEffect(() => {
    const fetchLocations = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/locations?includeCity=true');
        
        if (!response.ok) {
          throw new Error('Lokasyonlar getirilemedi');
        }
        
        const data = await response.json();
        setLocations(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Bir hata oluştu');
      } finally {
        setLoading(false);
      }
    };

    fetchLocations();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/locations/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Silme işlemi başarısız oldu');
      }

      setLocations(locations.filter(loc => loc.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Silme işlemi başarısız oldu');
    }
  };

  const toggleRowExpand = (id: string) => {
    setExpandedRows(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Filtreleme mantığını burada uygulayın
  const filteredLocations = locations.filter(location => {
    if (filters.city && !location.city.name.toLowerCase().includes(filters.city.toLowerCase())) {
      return false;
    }
    return true;
  });

  if (loading) return <div>Yükleniyor...</div>;
  if (error) return <div className="text-red-600">Hata: {error}</div>;

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Detay</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Şehir</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Başlık</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mimar</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Yapım Yılı</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">İşlemler</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredLocations.map((location) => (
              <>
                <tr key={location.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => toggleRowExpand(location.id)}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      {expandedRows[location.id] ? (
                        <FiChevronUp className="h-5 w-5" />
                      ) : (
                        <FiChevronDown className="h-5 w-5" />
                      )}
                    </button>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">{location.city.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap font-medium">{location.title}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{location.madeBy}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{location.yearOfProd}</td>
                  <td className="px-6 py-4 whitespace-nowrap flex space-x-2">
                    <button
                      onClick={() => {
                        setSelectedLocation(location);
                        setEditModalOpen(true);
                      }}
                      className="text-blue-600 hover:text-blue-900 p-1"
                      title="Düzenle"
                    >
                      <FiEdit2 className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(location.id)}
                      className="text-red-600 hover:text-red-900 p-1"
                      title="Sil"
                    >
                      <FiTrash2 className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
                {expandedRows[location.id] && (
                  <tr>
                    <td colSpan={6} className="px-6 py-4 bg-gray-50">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h3 className="font-medium text-gray-900 mb-2">Mimari Bilgiler</h3>
                          <div className="space-y-2">
                            <p><span className="font-medium">Mimari:</span> {location.architectural}</p>
                            <p><span className="font-medium">Mimari Stil:</span> {location.architecturalStyle}</p>
                            <p><span className="font-medium">Orijinal Kullanım:</span> {location.originalUse}</p>
                            <p><span className="font-medium">Güncel Kullanım:</span> {location.todaysUse}</p>
                          </div>
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900 mb-2">Görseller</h3>
                          <div className="space-y-2">
                            <p><span className="font-medium">Ana Resim:</span></p>
                            <img 
                              src={location.imageUrl} 
                              alt={location.title}
                              className="h-32 object-cover rounded"
                            />
                            {location.additionalImages.length > 0 && (
                              <>
                                <p className="font-medium mt-2">Ek Resimler:</p>
                                <div className="flex flex-wrap gap-2">
                                  {location.additionalImages.map((img, index) => (
                                    <img
                                      key={index}
                                      src={img}
                                      alt={`${location.title} - Ek ${index + 1}`}
                                      className="h-24 object-cover rounded"
                                    />
                                  ))}
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                        <div className="md:col-span-2">
                          <h3 className="font-medium text-gray-900 mb-2">Açıklama</h3>
                          <p className="whitespace-pre-line">{location.description}</p>
                        </div>
                        {location.detailed && (
                          <div className="md:col-span-2">
                            <h3 className="font-medium text-gray-900 mb-2">Detaylı Bilgi</h3>
                            <p className="whitespace-pre-line">{location.detailed}</p>
                          </div>
                        )}
                        {location.source && location.source.length > 0 && (
                          <div className="md:col-span-2">
                            <h3 className="font-medium text-gray-900 mb-2">Kaynaklar</h3>
                            <ul className="list-disc pl-5 space-y-1">
                              {location.source.map((src, index) => (
                                <li key={index}>{src}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>

      {selectedLocation && (
        <EditLocationModal
          isOpen={editModalOpen}
          onClose={() => setEditModalOpen(false)}
          location={selectedLocation}
          onSuccess={(updatedLocation: Location) => {
            setLocations(locations.map(loc =>
              loc.id === updatedLocation.id ? updatedLocation : loc
            ));
          }}
        />
      )}
    </div>
  );
}