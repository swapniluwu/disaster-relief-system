import { useEffect, useState } from 'react';
import { disasterApi } from '../services/api';
import { statusBadgeClass } from '../utils/helpers';

const defaultForm = {
  title: '',
  location: '',
  description: ''
};

const DisasterManagement = () => {
  const [disasters, setDisasters] = useState([]);
  const [form, setForm] = useState(defaultForm);
  const [error, setError] = useState('');

  const fetchDisasters = async () => {
    const response = await disasterApi.list();
    setDisasters(response.data);
  };

  useEffect(() => {
    fetchDisasters();
  }, []);

  const onChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');

    try {
      await disasterApi.create(form);
      setForm(defaultForm);
      fetchDisasters();
    } catch (apiError) {
      setError(apiError.response?.data?.message || 'Failed to create disaster');
    }
  };

  const toggleStatus = async (disaster) => {
    await disasterApi.update(disaster._id, { active: !disaster.active });
    fetchDisasters();
  };

  const removeDisaster = async (id) => {
    await disasterApi.remove(id);
    fetchDisasters();
  };

  return (
    <section className="space-y-5">
      <form className="card" onSubmit={onSubmit}>
        <h2 className="text-xl font-bold">Disaster Event Management</h2>
        {error && <p className="mt-3 rounded-lg bg-rose-100 p-2 text-sm text-rose-700">{error}</p>}

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <input className="input" name="title" placeholder="Event title" value={form.title} onChange={onChange} required />
          <input className="input" name="location" placeholder="Location" value={form.location} onChange={onChange} required />
          <textarea
            className="input sm:col-span-2"
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={onChange}
            required
          />
        </div>

        <button className="btn-primary mt-4">Create Disaster Event</button>
      </form>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left text-slate-600">
              <th className="py-2">Title</th>
              <th className="py-2">Location</th>
              <th className="py-2">Status</th>
              <th className="py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {disasters.map((disaster) => (
              <tr key={disaster._id} className="border-b border-slate-100">
                <td className="py-2">{disaster.title}</td>
                <td className="py-2">{disaster.location}</td>
                <td className="py-2">
                  <span className={`rounded-full px-2 py-1 text-xs font-medium ${statusBadgeClass(disaster.active ? 'active' : 'inactive')}`}>
                    {disaster.active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="space-x-2 py-2">
                  <button className="btn-outline" onClick={() => toggleStatus(disaster)} type="button">
                    Toggle
                  </button>
                  <button className="btn-outline" onClick={() => removeDisaster(disaster._id)} type="button">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default DisasterManagement;
