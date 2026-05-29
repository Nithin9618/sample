export function StatCard({ title, value, icon, trend, trendUp }) {
  const formatValue = (val) => {
    if (typeof val === 'number') {
      if (val >= 1000) {
        return val.toLocaleString();
      }
      return val;
    }
    return val;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{formatValue(value)}</p>
        </div>
        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${icon.bgColor}`}>
          <span className="text-2xl">{icon.icon}</span>
        </div>
      </div>
      {trend && (
        <div className="mt-4 flex items-center">
          <span className={`text-sm font-medium ${trendUp ? 'text-green-600' : 'text-red-600'}`}>
            {trendUp ? '↑' : '↓'} {trend}%
          </span>
          <span className="text-sm text-gray-400 ml-2">vs last month</span>
        </div>
      )}
    </div>
  );
}