export const formatDate = (dateString) =>
  new Date(dateString).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

export const roleLabel = (role) =>
  ({
    admin: 'Admin',
    volunteer: 'Volunteer',
    citizen: 'Citizen',
    ngo: 'NGO'
  }[role] || role);

export const statusBadgeClass = (status) => {
  const map = {
    pending: 'bg-amber-100 text-amber-700',
    approved: 'bg-sky-100 text-sky-700',
    rejected: 'bg-rose-100 text-rose-700',
    fulfilled: 'bg-emerald-100 text-emerald-700',
    in_progress: 'bg-indigo-100 text-indigo-700',
    delivered: 'bg-emerald-100 text-emerald-700',
    active: 'bg-emerald-100 text-emerald-700',
    inactive: 'bg-slate-200 text-slate-700'
  };

  return map[status] || 'bg-slate-100 text-slate-700';
};
