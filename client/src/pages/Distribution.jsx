import { useEffect, useState } from 'react';
import { distributionApi, inventoryApi, victimApi } from '../services/api';
import { statusBadgeClass } from '../utils/helpers';
import { useAuth } from '../context/AuthContext';

const Distribution = () => {
  const { user } = useAuth();
  const [victims, setVictims] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [records, setRecords] = useState([]);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    victim: '',
    inventoryItem: '',
    quantity: 1,
    remarks: ''
  });

  const fetchData = async () => {
    const [victimResponse, inventoryResponse, distributionResponse] = await Promise.all([
      victimApi.list(),
      inventoryApi.list(),
      distributionApi.list()
    ]);

    setVictims(victimResponse.data);
    setInventory(inventoryResponse.data.filter((item) => item.quantity > 0));
    setRecords(distributionResponse.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const onChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const assignRelief = async (event) => {
    event.preventDefault();
    setError('');

    try {
      await distributionApi.create({
        victim: form.victim,
        items: [{ inventoryItem: form.inventoryItem, quantity: Number(form.quantity) }],
        remarks: form.remarks
      });
      setForm({ victim: '', inventoryItem: '', quantity: 1, remarks: '' });
      fetchData();
    } catch (apiError) {
      setError(apiError.response?.data?.message || 'Failed to assign distribution');
    }
  };

  const onStatusChange = async (id, status) => {
    await distributionApi.updateStatus(id, status);
    fetchData();
  };

  return (
    <section className="space-y-5">
      {user.role === 'admin' && (
        <form className="card" onSubmit={assignRelief}>
          <h2 className="text-xl font-bold">Assign Relief</h2>
          {error && <p className="mt-3 rounded-lg bg-rose-100 p-2 text-sm text-rose-700">{error}</p>}

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <select className="input" name="victim" value={form.victim} onChange={onChange} required>
              <option value="">Select victim request</option>
              {victims.map((victim) => (
                <option key={victim._id} value={victim._id}>
                  {victim.name} - Priority {victim.priorityScore}
                </option>
              ))}
            </select>

            <select className="input" name="inventoryItem" value={form.inventoryItem} onChange={onChange} required>
              <option value="">Select inventory item</option>
              {inventory.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.itemName} ({item.quantity})
                </option>
              ))}
            </select>

            <input
              className="input"
              type="number"
              min="1"
              name="quantity"
              value={form.quantity}
              onChange={onChange}
              required
            />

            <input className="input" name="remarks" placeholder="Remarks" value={form.remarks} onChange={onChange} />
          </div>

          <button className="btn-primary mt-4">Assign Distribution</button>
        </form>
      )}

      <div className="card overflow-x-auto">
        <h3 className="mb-3 text-lg font-semibold">Distribution Tracker</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left text-slate-600">
              <th className="py-2">Victim</th>
              <th className="py-2">Location</th>
              <th className="py-2">Status</th>
              <th className="py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr key={record._id} className="border-b border-slate-100">
                <td className="py-2">{record.victim?.name}</td>
                <td className="py-2">{record.victim?.location}</td>
                <td className="py-2">
                  <span className={`rounded-full px-2 py-1 text-xs font-medium ${statusBadgeClass(record.status)}`}>
                    {record.status}
                  </span>
                </td>
                <td className="py-2">
                  <select
                    className="input max-w-[170px]"
                    value={record.status}
                    onChange={(event) => onStatusChange(record._id, event.target.value)}
                  >
                    <option value="pending">Pending</option>
                    <option value="in_progress">In Progress</option>
                    <option value="delivered">Delivered</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Distribution;
