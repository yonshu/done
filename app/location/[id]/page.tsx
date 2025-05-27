import { db } from '@/database/drizzle';
import { locations } from '@/database/schema';
import { eq } from 'drizzle-orm';
import { notFound } from 'next/navigation';

interface LocationPageProps {
  params: { id: string };
}

export default async function LocationPage({ params }: LocationPageProps) {
  const location = await db
    .select()
    .from(locations)
    .where(eq(locations.id, params.id));

  if (!location[0]) {
    notFound();
  }

  const {
    title,
    imageUrl,
    madeBy,
    architecturalStyle,
    yearOfProd,
    originalUSe,
    todaysUse,
    description,
    detailed
  } = location[0];

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Header Section */}
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6 text-center">{title}</h1>
        {madeBy && (
          <p className="text-xl text-gray-600 mb-6 text-center">Designed by {madeBy}</p>
        )}
      </header>

      {/* Hero Image */}
      <div className="w-full h-[400px] rounded-lg overflow-hidden mb-10 shadow-lg">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Quick Facts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="font-semibold text-gray-500 mb-2">Architectural Style</h3>
          <p className="text-lg">{architecturalStyle}</p>
        </div>
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="font-semibold text-gray-500 mb-2">Year Built</h3>
          <p className="text-lg">{yearOfProd}</p>
        </div>
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="font-semibold text-gray-500 mb-2">Current Use</h3>
          <p className="text-lg">{todaysUse}</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Description */}
        <div className="lg:col-span-2">
          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
              Architectural Significance
            </h2>
            <div className="prose max-w-none text-gray-700">
              {description.split('\n').map((paragraph, i) => (
                <p key={i} className="mb-4">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>

          {/* Detailed Information */}
          {detailed && (
            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
                Detailed Analysis
              </h2>
              <div className="prose max-w-none text-gray-700">
                {detailed.split('\n').map((paragraph, i) => (
                  <p key={i} className="mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Historical Usage */}
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="font-semibold text-blue-800 mb-3">Historical Usage</h3>
            <div className="space-y-2">
              <div>
                <p className="text-sm text-blue-600">Original Use</p>
                <p className="font-medium">{originalUSe}</p>
              </div>
              <div>
                <p className="text-sm text-blue-600">Current Use</p>
                <p className="font-medium">{todaysUse}</p>
              </div>
            </div>
          </div>

          {/* Architectural Details */}
          <div className="bg-gray-100 p-6 rounded-lg">
            <h3 className="font-semibold text-gray-800 mb-3">Architectural Details</h3>
            <div className="space-y-3">
              {madeBy && (
                <div>
                  <p className="text-sm text-gray-500">Architect/Designer</p>
                  <p className="font-medium">{madeBy}</p>
                </div>
              )}
              {architecturalStyle && (
                <div>
                  <p className="text-sm text-gray-500">Style</p>
                  <p className="font-medium">{architecturalStyle}</p>
                </div>
              )}
              {yearOfProd && (
                <div>
                  <p className="text-sm text-gray-500">Year Completed</p>
                  <p className="font-medium">{yearOfProd}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}