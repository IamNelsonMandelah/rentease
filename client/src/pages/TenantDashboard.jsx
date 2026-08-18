import { useEffect, useState } from 'react';
import api from '../api/client';

export default function TenantDashboard() {
  const [leases, setLeases] = useState([]);
  const [payAmount, setPayAmount] = useState({});
  const [message, setMessage] = useState('');

  const loadLeases = async () => {
    const { data } = await api.get('/leases/mine');
    setLeases(data);
  };

  useEffect(() => { loadLeases(); }, []);

  const pay = async (leaseId) => {
    setMessage('');
    try {
      await api.post('/payments', { lease_id: leaseId, amount: payAmount[leaseId] });
      setMessage('Payment recorded.');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Payment failed');
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-8 px-4">
      <h1 className="text-2xl font-medium mb-4">My leases</h1>
      {message && <p className="text-sm text-teal-700 mb-4">{message}</p>}
      {leases.length === 0 ? (
        <p className="text-gray-500">No leases yet — browse properties to apply.</p>
      ) : (
        <div className="space-y-4">
          {leases.map((l) => (
            <div key={l.id} className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="font-medium">{l.property?.title}</h3>
              <p className="text-sm text-gray-500">{l.property?.address}</p>
              <p className="text-sm mt-1">
                Status: <span className="font-medium">{l.status}</span> · Rent: KSh {Number(l.rent_amount).toLocaleString()}/mo
              </p>
              {l.status === 'active' && (
                <div className="flex gap-2 mt-3">
                  <input
                    type="number" placeholder="Amount"
                    value={payAmount[l.id] || ''}
                    onChange={(e) => setPayAmount({ ...payAmount, [l.id]: e.target.value })}
                    className="border border-gray-300 rounded-md px-3 py-1.5 text-sm w-32"
                  />
                  <button onClick={() => pay(l.id)} className="bg-teal-600 text-white px-3 py-1.5 rounded-md text-sm">
                    Pay rent
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
