import { useEffect, useState } from 'react';
import api from '../api/client';

const emptyForm = { title: '', description: '', address: '', monthly_rent: '', bedrooms: 1 };

export default function LandlordDashboard() {
  const [properties, setProperties] = useState([]);
  const [leases, setLeases] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState('');

  const load = async () => {
    const [p, l] = await Promise.all([api.get('/properties/mine/list'), api.get('/leases/landlord')]);
    setProperties(p.data);
    setLeases(l.data);
  };

  useEffect(() => { load(); }, []);

  const createProperty = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await api.post('/properties', form);
      setForm(emptyForm);
      setMessage('Listing created.');
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to create listing');
    }
  };

  const deleteProperty = async (id) => {
    await api.delete(`/properties/${id}`);
    load();
  };

  const leaseAction = async (id, action) => {
    await api.patch(`/leases/${id}/${action}`);
    load();
  };

  return (
    <div className="max-w-4xl mx-auto mt-8 px-4 space-y-10">
      <section>
        <h1 className="text-2xl font-medium mb-4">List a new property</h1>
        <form onSubmit={createProperty} className="bg-white border border-gray-200 rounded-lg p-4 grid grid-cols-2 gap-3">
          <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm col-span-2" required />
          <input placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm col-span-2" required />
          <input type="number" placeholder="Monthly rent" value={form.monthly_rent}
            onChange={(e) => setForm({ ...form, monthly_rent: e.target.value })}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm" required />
          <input type="number" placeholder="Bedrooms" value={form.bedrooms}
            onChange={(e) => setForm({ ...form, bedrooms: e.target.value })}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm" />
          <textarea placeholder="Description" value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm col-span-2" rows={3} />
          <button className="bg-teal-600 text-white px-4 py-2 rounded-md text-sm col-span-2">Create listing</button>
        </form>
        {message && <p className="text-sm text-gray-600 mt-2">{message}</p>}
      </section>

      <section>
        <h2 className="text-xl font-medium mb-3">My listings</h2>
        <div className="space-y-2">
          {properties.map((p) => (
            <div key={p.id} className="bg-white border border-gray-200 rounded-lg p-3 flex justify-between items-center">
              <div>
                <p className="font-medium">{p.title}</p>
                <p className="text-sm text-gray-500">{p.address} · KSh {Number(p.monthly_rent).toLocaleString()}/mo · {p.status}</p>
              </div>
              <button onClick={() => deleteProperty(p.id)} className="text-red-600 text-sm">Delete</button>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-medium mb-3">Lease applications</h2>
        <div className="space-y-2">
          {leases.map((l) => (
            <div key={l.id} className="bg-white border border-gray-200 rounded-lg p-3">
              <p className="font-medium">{l.property?.title}</p>
              <p className="text-sm text-gray-500">Tenant: {l.tenant?.name} ({l.tenant?.phone})</p>
              <p className="text-sm mt-1">Status: <span className="font-medium">{l.status}</span></p>
              {l.status === 'pending' && (
                <div className="flex gap-2 mt-2">
                  <button onClick={() => leaseAction(l.id, 'approve')} className="bg-teal-600 text-white px-3 py-1 rounded-md text-sm">Approve</button>
                  <button onClick={() => leaseAction(l.id, 'reject')} className="bg-gray-200 px-3 py-1 rounded-md text-sm">Reject</button>
                </div>
              )}
              {l.status === 'active' && (
                <button onClick={() => leaseAction(l.id, 'end')} className="mt-2 bg-gray-200 px-3 py-1 rounded-md text-sm">End lease</button>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
