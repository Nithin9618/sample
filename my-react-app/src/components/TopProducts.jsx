import { Card } from './Card';

export function TopProducts({ products }) {
  const maxSales = Math.max(...products.map(p => p.sales));

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(value);
  };

  return (
    <Card>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Top Products</h3>
        <p className="text-sm text-gray-500 mt-1">Best selling items this month</p>
      </div>

      <div className="space-y-4">
        {products.map((product, index) => {
          const salesPercentage = (product.sales / maxSales) * 100;
          
          return (
            <div key={product.id} className="flex items-center gap-4">
              <img
                src={product.image}
                alt={product.name}
                className="w-12 h-12 rounded-lg object-cover"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-medium text-gray-900 truncate">
                    {product.name}
                  </h4>
                  <span className="text-sm font-semibold text-gray-900">
                    {formatCurrency(product.revenue)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{product.sales} sales</span>
                  <div className="flex-1 mx-3">
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-600 rounded-full transition-all duration-300"
                        style={{ width: `${salesPercentage}%` }}
                      ></div>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400">#{index + 1}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}