'use client';

import { useState } from 'react';
import { FiPlus, FiFilter } from 'react-icons/fi';
import LocationTable from './components/LocationTable';
import AddLocationModal from './components/AddLocationModal';
import FilterLocationModal from './components/FilterLocationModal';


export default function LocationsPage() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [filters, setFilters] = useState<{ city: string }>({ city: '' });

  const handleFilter = (newFilters: { city: string }) => {
    setFilters(newFilters);
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Lokasyon Yönetimi</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setShowFilterModal(true)}
            className="flex items-center bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-md text-sm"
          >
            <FiFilter className="mr-2" />
            Filtrele
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md text-sm"
          >
            <FiPlus className="mr-2" />
            Lokasyon Ekle
          </button>
        </div>
      </div>

      <LocationTable key={refreshKey} filters={filters} />

      <AddLocationModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSuccess={() => setRefreshKey(prev => prev + 1)}
      />

      <FilterLocationModal
        isOpen={showFilterModal}
        onClose={() => setShowFilterModal(false)}
        onFilter={handleFilter}
      />
    </div>
  );
}