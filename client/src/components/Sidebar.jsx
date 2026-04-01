import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navByRole = {
  admin: [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/disasters', label: 'Disasters' },
    { to: '/inventory', label: 'Inventory' },
    { to: '/distribution', label: 'Distribution' }
  ],
  citizen: [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/victim-request', label: 'Request Relief' }
  ],
  volunteer: [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/distribution', label: 'Distribution' }
  ],
  ngo: [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/inventory', label: 'Inventory' }
  ]
};

const Sidebar = () => {
  const { user } = useAuth();
  const items = navByRole[user?.role] || [];

  return (
    <aside className="w-full rounded-xl border border-slate-200 bg-white p-3 md:w-64">
      <nav className="flex flex-col gap-2">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive ? 'bg-brand-600 text-white' : 'text-slate-700 hover:bg-slate-100'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
