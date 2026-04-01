import { useEffect, useState } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import DashboardCards from '../components/DashboardCards';
import { useAuth } from '../context/AuthContext';
import { distributionApi } from '../services/api';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalVictims: 0,
    pendingRequests: 0,
    totalDistributedItems: 0,
    inventoryStats: []
  });
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      if (user.role !== 'admin') return;

      try {
        const response = await distributionApi.dashboardStats();
        setStats(response.data);
      } catch (apiError) {
        setError(apiError.response?.data?.message || 'Failed to fetch dashboard stats');
      }
    };

    fetchStats();
  }, [user.role]);

  return (
    <section className="space-y-5">
      <div className="card bg-gradient-to-r from-brand-700 to-brand-500 text-white">
        <h2 className="text-2xl font-bold">Relief Operations Dashboard</h2>
        <p className="mt-1 text-sm text-brand-100">
          Track requests, prioritize victims, and coordinate deliveries in real time.
        </p>
      </div>

      {user.role === 'admin' ? (
        <>
          {error && <p className="rounded-lg bg-rose-100 p-3 text-sm text-rose-700">{error}</p>}
          <DashboardCards stats={stats} />

          <div className="card h-[340px]">
            <h3 className="mb-3 text-lg font-semibold">Inventory by Category</h3>
            <ResponsiveContainer width="100%" height="90%">
              <BarChart data={stats.inventoryStats}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="_id" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="totalQuantity" fill="#3f8f6b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      ) : (
        <div className="card">
          <h3 className="text-lg font-semibold">Role Access: {user.role}</h3>
          <p className="mt-1 text-sm text-slate-600">
            Use sidebar actions to submit requests, manage inventory, or update distribution status based on your role.
          </p>
        </div>
      )}
    </section>
  );
};

export default Dashboard;
