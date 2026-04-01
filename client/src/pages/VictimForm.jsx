import { useEffect, useState } from 'react';
import { victimApi } from '../services/api';
import { statusBadgeClass } from '../utils/helpers';

const VictimForm = () => {
  const [form, setForm] = useState({
    name: '',
    location: '',
    familySize: 1,
    severity: 5,
    vulnerability: 0,
    requiredItems: ''
  });
  const [requests, setRequests] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const fetchMyRequests = async () => {
    const response = await victimApi.myRequests();
    setRequests(response.data);
  };

  useEffect(() => {
    fetchMyRequests();
  }, []);

  const onChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    setError('');

    try {
      const payload = {
        ...form,
        familySize: Number(form.familySize),
        severity: Number(form.severity),
        vulnerability: Number(form.vulnerability),
        requiredItems: form.requiredItems
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean)
      };

      await victimApi.create(payload);
      setMessage('Relief request submitted successfully');
      setForm({
        name: '',
        location: '',
        familySize: 1,
        severity: 5,
        vulnerability: 0,
        requiredItems: ''
      });
      fetchMyRequests();
    } catch (apiError) {
      setError(apiError.response?.data?.message || 'Failed to submit request');
    }
  };

  return (
    <section className="space-y-5">
      <form className="card" onSubmit={onSubmit}>
        <h2 className="text-xl font-bold">Victim Relief Request</h2>

        {message && <p className="mt-3 rounded-lg bg-emerald-100 p-2 text-sm text-emerald-700">{message}</p>}
        {error && <p className="mt-3 rounded-lg bg-rose-100 p-2 text-sm text-rose-700">{error}</p>}

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <input className="input sm:col-span-2" name="name" placeholder="Name" value={form.name} onChange={onChange} required />
          <input className="input sm:col-span-2" name="location" placeholder="Location" value={form.location} onChange={onChange} required />
          <input className="input" name="familySize" type="number" min="1" value={form.familySize} onChange={onChange} required />
          <input className="input" name="severity" type="number" min="1" max="10" value={form.severity} onChange={onChange} required />
          <input className="input" name="vulnerability" type="number" min="0" max="10" value={form.vulnerability} onChange={onChange} />
          <input
            className="input"
            name="requiredItems"
            placeholder="Required items (comma separated)"
            value={form.requiredItems}
            onChange={onChange}
          />
        </div>

        <button className="btn-primary mt-4">Submit Request</button>
      </form>

      <div className="card overflow-x-auto">
        <h3 className="mb-3 text-lg font-semibold">My Requests</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left text-slate-600">
              <th className="py-2">Location</th>
              <th className="py-2">Priority</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((request) => (
              <tr key={request._id} className="border-b border-slate-100">
                <td className="py-2">{request.location}</td>
                <td className="py-2">{request.priorityScore}</td>
                <td className="py-2">
                  <span className={`rounded-full px-2 py-1 text-xs font-medium ${statusBadgeClass(request.requestStatus)}`}>
                    {request.requestStatus}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default VictimForm;
