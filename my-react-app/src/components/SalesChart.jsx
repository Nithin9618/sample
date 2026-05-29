import { useState, useMemo } from 'react';
import { Card } from './Card';

export function SalesChart({ data }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const { maxValue, barWidth, barGap } = useMemo(() => {
    const max = Math.max(...data.map(d => d.revenue));
    return { maxValue: max, barWidth: 28, barGap: 12 };
  }, [data]);

  const formatRevenue = (value) => {
    if (value >= 1000) {
      return `$${(value / 1000).toFixed(1)}k`;
    }
    return `$${value}`;
  };

  return (
    <Card className="col-span-full lg:col-span-2">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Monthly Sales</h3>
          <p className="text-sm text-gray-500 mt-1">Revenue overview for the year</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-indigo-600"></div>
            <span className="text-sm text-gray-600">Revenue</span>
          </div>
        </div>
      </div>

      <div className="relative h-64">
        <div className="absolute inset-0 flex items-end justify-around pb-2">
          {data.map((item, index) => {
            const height = (item.revenue / maxValue) * 100;
            const isHovered = hoveredIndex === index;
            
            return (
              <div
                key={item.month}
                className="flex flex-col items-center flex-1 max-w-[60px]"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="relative w-full flex justify-center">
                  <div
                    className={`w-full rounded-t-md transition-all duration-200 ${
                      isHovered ? 'bg-indigo-600' : 'bg-indigo-500'
                    }`}
                    style={{
                      height: `${height}%`,
                      minHeight: '4px',
                      width: `${barWidth}px`,
                    }}
                  >
                    {(isHovered || hoveredIndex === null) && (
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                        {formatRevenue(item.revenue)}
                      </div>
                    )}
                  </div>
                </div>
                <span className="text-xs text-gray-500 mt-2">{item.month}</span>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}