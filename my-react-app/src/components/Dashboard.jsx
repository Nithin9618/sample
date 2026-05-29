import { useMemo } from 'react';
import { StatCard } from './StatCard';
import { SalesChart } from './SalesChart';
import { TopProducts } from './TopProducts';
import { salesData } from '../data/salesData';

export function Dashboard() {
  const stats = useMemo(() => [
    {
      title: 'Total Revenue',
      value: salesData.stats.totalRevenue,
      icon: { icon: '💰', bgColor: 'bg-green-100' },
      trend: 8.2,
      trendUp: true,
    },
    {
      title: 'Orders',
      value: salesData.stats.orders,
      icon: { icon: '📦', bgColor: 'bg-blue-100' },
      trend: 12.5,
      trendUp: true,
    },
    {
      title: 'Customers',
      value: salesData.stats.customers,
      icon: { icon: '👥', bgColor: 'bg-purple-100' },
      trend: 5.3,
      trendUp: true,
    },
    {
      title: 'Growth',
      value: `${salesData.stats.growth}%`,
      icon: { icon: '📈', bgColor: 'bg-orange-100' },
      trend: 2.1,
      trendUp: false,
    },
  ], []);

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Sales Dashboard</h1>
          <p className="text-gray-500 mt-1">Track your business performance and metrics</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* Charts and Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          <SalesChart data={salesData.monthlySales} />
          <TopProducts products={salesData.topProducts} />
        </div>
      </div>
    </div>
  );
}