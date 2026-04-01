const DashboardCards = ({ stats }) => {
  const cards = [
    { label: 'Total Victims', value: stats.totalVictims ?? 0 },
    { label: 'Pending Requests', value: stats.pendingRequests ?? 0 },
    { label: 'Distributed Items', value: stats.totalDistributedItems ?? 0 }
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => (
        <div key={card.label} className="card">
          <p className="text-sm text-slate-500">{card.label}</p>
          <p className="mt-2 text-3xl font-bold text-brand-700">{card.value}</p>
        </div>
      ))}
    </div>
  );
};

export default DashboardCards;
