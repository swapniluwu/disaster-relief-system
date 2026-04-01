import { useEffect, useState } from 'react';
import { inventoryApi } from '../services/api';

const defaultForm = {
  itemName: '',
  category: 'food',
  quantity: 0,
  unit: 'units'
};

const Inventory = () => {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(defaultForm);
  const [error, setError] = useState('');

  const fetchInventory = async () => {
    const response = await inventoryApi.list();
    setItems(response.data);
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const onChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');

    try {
      await inventoryApi.create({ ...form, quantity: Number(form.quantity) });
      setForm(defaultForm);
      fetchInventory();
    } catch (apiError) {
      setError(apiError.response?.data?.message || 'Failed to add inventory item');
    }
  };

  return (
    <section className="space-y-5">
      <form className="card" onSubmit={onSubmit}>
        <h2 className="text-xl font-bold">Inventory Management</h2>
        {error && <p className="mt-3 rounded-lg bg-rose-100 p-2 text-sm text-rose-700">{error}</p>}

        <div className="mt-4 grid gap-3 sm:grid-cols-4">
          <input className="input sm:col-span-2" name="itemName" placeholder="Item name" value={form.itemName} onChange={onChange} required />
          <select className="input" name="category" value={form.category} onChange={onChange}>
            <option value="food">Food</option>
            <option value="medicine">Medicine</option>
            <option value="clothes">Clothes</option>
            <option value="shelter">Shelter</option>
            <option value="hygiene">Hygiene</option>
            <option value="other">Other</option>
          </select>
          <input className="input" type="number" name="quantity" min="0" value={form.quantity} onChange={onChange} required />
          <input className="input" name="unit" value={form.unit} onChange={onChange} />
        </div>

        <button className="btn-primary mt-4">Add Item</button>
      </form>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left text-slate-600">
              <th className="py-2">Item</th>
              <th className="py-2">Category</th>
              <th className="py-2">Quantity</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item._id} className="border-b border-slate-100">
                <td className="py-2">{item.itemName}</td>
                <td className="py-2 capitalize">{item.category}</td>
                <td className="py-2">{item.quantity} {item.unit}</td>
                <td className="py-2">{item.available ? 'Available' : 'Out of stock'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Inventory;
