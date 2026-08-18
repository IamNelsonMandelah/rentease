import { useEffect, useState } from 'react';
import api from '../api/client';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [properties, setProperties] = useState([]);

  const load = async () => {
    const [s, u, p] = await Promise.all([
      api.get('/admin/stats'),
      api.get('/admin/users'),
      api.get('/admin/properties'),
    ]);
    setStats(s.data);
    setUsers(u.data);
    setProperties(p.data);
  };

  useEffect(() => { load(); }, []);

  const toggleActive = async (id, is_active) => {
    await api.patch(`/admin/users/${id}/active`, { is_active: !is_active });
    load();
  };

  const flagProperty = async (id) => {
    await api.patch(`/admin/properties/${id}/flag`);
    load();
  };

  return (
    <div className="max-w-4xl mx-auto mt-8 px-4 space-y-10">
      <section>
        <h1 className="text-2xl font-medium mb-4">System overview</h1>
        {stats && (
          <div className="grid grid-cols-4 gap-3">
            {[
              ['Properties', stats.totalProperties],
              ['Active leases', stats.activeLeases],
              ['Revenue', `KSh ${Number(stats.totalRevenue).toLocaleString()}`],
              ['Users', stats.totalUsers],
            ].map(([label, value]) => (
              <div key={label} className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                <p className="text-2xl font-medium text-teal-700">{value}</p>
                <p className="text-sm text-gray-500">{label}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="text-xl font-medium mb-3">Users</h2>
        <div className="space-y-2">
          {users.map((u) => (
            <div key={u.id} className="bg-white border border-gray-200 rounded-lg p-3 flex justify-between items-center">
              <div>
                <p className="font-medium">{u.name} <span className="text-sm text-gray-400">({u.role})</span></p>
                <p className="text-sm text-gray-500">{u.email}</p>
              </div>
              <button
                onClick={() => toggleActive(u.id, u.is_active)}
                className={`text-sm px-3 py-1 rounded-md ${u.is_active ? 'bg-gray-200' : 'bg-red-100 text-red-700'}`}
              >
                {u.is_active ? 'Deactivate' : 'Reactivate'}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-medium mb-3">All properties</h2>
        <div className="space-y-2">
          {properties.map((p) => (
            <div key={p.id} className="bg-white border border-gray-200 rounded-lg p-3 flex justify-between items-center">
              <div>
                <p className="font-medium">{p.title}</p>
                <p className="text-sm text-gray-500">{p.address} · {p.status}</p>
              </div>
              {p.status !== 'flagged' && (
                <button onClick={() => flagProperty(p.id)} className="text-sm px-3 py-1 rounded-md bg-amber-100 text-amber-700">
                  Flag
                </button>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
