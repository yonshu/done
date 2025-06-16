import React from "react";
import { eq, count, desc } from "drizzle-orm";
import { db } from "@/database/drizzle";
import { cities, locations, users } from "@/database/schema";

const Page = async () => {
  // İstatistikleri çek
  const userStats = await db
    .select({
      totalUsers: count(users.id),
    })
    .from(users);

  const locationStats = await db
    .select({
      totalLocations: count(locations.id),
    })
    .from(locations);

  const stats = {
    totalUsers: userStats[0]?.totalUsers || 0,
    totalLocations: locationStats[0]?.totalLocations || 0,
  };

  // Son 6 kullanıcıyı çek
  const recentUsers = await db
    .select()
    .from(users)
    .orderBy(desc(users.createdAt))
    .limit(6);

  // Son 6 lokasyonu çek (şehir ismiyle birlikte)
  const recentLocations = await db
    .select({
      location: locations,
      cityName: cities.name,
    })
    .from(locations)
    .leftJoin(cities, eq(locations.city, cities.id))
    .orderBy(desc(locations.createdAt))
    .limit(6);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
      
      {/* İstatistik Kartları */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-2">Toplam Kullanıcı</h2>
          <p className="text-3xl font-bold text-blue-600">
            {stats.totalUsers}
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-2">Toplam Lokasyon</h2>
          <p className="text-3xl font-bold text-green-600">
            {stats.totalLocations}
          </p>
        </div>
      </div>

      {/* Son Kullanıcılar Tablosu */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h2 className="text-xl font-semibold mb-4">Son Eklenen Kullanıcılar</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ad</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rol</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kayıt Tarihi</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentUsers.map((user) => (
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
                    {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Son Lokasyonlar Tablosu */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Son Eklenen Lokasyonlar</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Başlık</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Şehir</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Günümüz Kullanımı</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Eklenme Tarihi</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentLocations.map(({location, cityName}) => (
                <tr key={location.id}>
                  <td className="px-6 py-4 whitespace-nowrap font-medium">{location.title}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{cityName}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{location.todaysUse}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {location.createdAt ? new Date(location.createdAt).toLocaleDateString() : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Page;