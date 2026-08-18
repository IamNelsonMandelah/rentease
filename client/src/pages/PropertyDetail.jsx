import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function PropertyDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [property, setProperty] = useState(null);
  const [dates, setDates] = useState({ start_date: '', end_date: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.get(`/properties/${id}`).then((res) => setProperty(res.data));
  }, [id]);

  const applyForLease = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await api.post('/leases', { property_id: id, ...dates });
      setMessage('Application submitted — the landlord will review it.');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Application failed');
    }
  };

  if (!property) return <p className="text-center mt-16 text-gray-500">Loading...</p>;

  return (
    <div className="max-w-2xl mx-auto mt-8 px-4">
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h1 className="text-2xl font-medium">{property.title}</h1>
        <p className="text-gray-500">{property.address}</p>
        <p className="text-gray-500">{property.bedrooms} bedroom(s)</p>
        <p className="text-xl font-medium text-teal-700 mt-2">
          KSh {Number(property.monthly_rent).toLocaleString()}/mo
        </p>
        <p className="mt-4 text-sm text-gray-700">{property.description}</p>
        <p className="mt-4 text-sm text-gray-500">Landlord: {property.landlord?.name}</p>

        {user?.role === 'tenant' && property.status === 'available' && (
          <form onSubmit={applyForLease} className="mt-6 border-t pt-6 space-y-3">
            <h2 className="font-medium">Apply for this lease</h2>
            <div className="flex gap-3">
              <input type="date" required value={dates.start_date}
                onChange={(e) => setDates({ ...dates, start_date: e.target.value })}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm" />
              <input type="date" required value={dates.end_date}
                onChange={(e) => setDates({ ...dates, end_date: e.target.value })}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm" />
            </div>
            <button className="bg-teal-600 text-white px-4 py-2 rounded-md text-sm">Apply</button>
            {message && <p className="text-sm text-gray-600">{message}</p>}
          </form>
        )}
        {property.status !== 'available' && (
          <p className="mt-6 text-sm text-amber-700">This property is currently {property.status}.</p>
        )}
      </div>
    </div>
  );
}
