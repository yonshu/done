'use client';

import { User as NextAuthUser } from 'next-auth';
import { useEffect, useState } from 'react';
import { FiTrash2 } from 'react-icons/fi';

interface User extends NextAuthUser {
  id: string;
  fullName: string;
  role: string;
}

export default function AllUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteStatus, setDeleteStatus] = useState<{id: string, status: 'success' | 'error' | null, message: string}>({id: '', status: null, message: ''});

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/users');
      if (!response.ok) {
        throw new Error('Kullanıcılar getirilemedi');
      }
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (userId: string, userRole: string) => {
    if (userRole === "ADMIN") {
      setDeleteStatus({id: userId, status: 'error', message: 'Admin kullanıcılar silinemez'});
      setTimeout(() => setDeleteStatus({id: '', status: null, message: ''}), 3000);
      return;
    }

    try {
      const response = await fetch('/api/users', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id: userId }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Silme işlemi başarısız oldu');
      }

      setDeleteStatus({id: userId, status: 'success', message: 'Kullanıcı başarıyla silindi'});
      fetchUsers(); // Listeyi güncelle
    } catch (err) {
      setDeleteStatus({id: userId, status: 'error', message: err instanceof Error ? err.message : 'Silme işlemi başarısız oldu'});
    } finally {
      setTimeout(() => setDeleteStatus({id: '', status: null, message: ''}), 3000);
    }
  };

  if (loading) {
    return (
      <div className="p-6 flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Hata!</strong>
          <span className="block sm:inline"> {error}</span>
          <button 
            onClick={() => {
              setError(null);
              fetchUsers();
            }}
            className="absolute top-0 right-0 px-4 py-3"
          >
            <svg className="fill-current h-6 w-6 text-red-500" role="button" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
              <title>Close</title>
              <path d="M14.348 14.849a1.2 1.2 0 0 1-1.697 0L10 11.819l-2.651 3.029a1.2 1.2 0 1 1-1.697-1.697l2.758-3.15-2.759-3.152a1.2 1.2 0 1 1 1.697-1.697L10 8.183l2.651-3.031a1.2 1.2 0 1 1 1.697 1.697l-2.758 3.152 2.758 3.15a1.2 1.2 0 0 1 0 1.698z"/>
            </svg>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Tüm Kullanıcılar</h1>
      
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">İsim</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">E-posta</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rol</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">İşlemler</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {users.map((user) => (
              <tr key={user.id}>
                <td className="px-6 py-4 whitespace-nowrap">{user.fullName}</td>
                <td className="px-6 py-4 whitespace-nowrap">{user.email}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                    ${user.role === "ADMIN" ? "bg-purple-100 text-purple-800" : "bg-blue-100 text-blue-800"}`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {user.role !== "ADMIN" && (
                    <div className="flex items-center">
                      <button
                        onClick={() => handleDelete(user.id, user.role)}
                        className="group relative p-1 text-gray-500 hover:text-red-600 transition-colors"
                        title="Kullanıcıyı sil"
                      >
                        <FiTrash2 className="h-5 w-5" />
                        <span className="absolute opacity-0 group-hover:opacity-100 bg-gray-800 text-white text-xs rounded py-1 px-2 bottom-full -left-1/2 transform -translate-x-1/4 mb-2 whitespace-nowrap">
                          Sil
                        </span>
                      </button>
                      
                      {deleteStatus.id === user.id && (
                        <span className={`text-sm ml-2 ${
                          deleteStatus.status === 'success' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {deleteStatus.message}
                        </span>
                      )}
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}