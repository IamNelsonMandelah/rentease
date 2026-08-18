import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';

export default function BrowseProperties() {
  const [properties, setProperties] = useState([]);
  const [filters, setFilters] = useState({ location: '', bedrooms: '', maxPrice: '' });
  const [loading, setLoading] = useState(true);

  const fetchProperties = async () => {
    setLoading(true);
    const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v));
    const { data } = await api.get('/properties', { params });
    setProperties(data);
    setLoading(false);
  };

  useEffect(() => { fetchProperties(); }, []); // eslint-disable-line

  return (
    <div className="max-w-5xl mx-auto mt-8 px-4">
      <h1 className="text-2xl font-medium mb-4">Available properties</h1>

      <form
        onSubmit={(e) => { e.preventDefault(); fetchProperties(); }}
        className="flex gap-3 mb-6 flex-wrap"
      >
        <input placeholder="Location" value={filters.location}
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm" />
        <input placeholder="Bedrooms" type="number" value={filters.bedrooms}
          onChange={(e) => setFilters({ ...filters, bedrooms: e.target.value })}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm w-28" />
        <input placeholder="Max price" type="number" value={filters.maxPrice}
          onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm w-32" />
        <button className="bg-teal-600 text-white px-4 py-2 rounded-md text-sm">Filter</button>
      </form>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : properties.length === 0 ? (
        <p className="text-gray-500">No properties match your filters.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {properties.map((p) => (
            <Link
              key={p.id} to={`/properties/${p.id}`}
              className="block bg-white border border-gray-200 rounded-lg p-4 hover:border-teal-400"
            >
              <h3 className="font-medium">{p.title}</h3>
              <p className="text-sm text-gray-500">{p.address}</p>
              <p className="text-sm text-gray-500">{p.bedrooms} bed</p>
              <p className="mt-2 font-medium text-teal-700">KSh {Number(p.monthly_rent).toLocaleString()}/mo</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
