import type { WeeklyData } from '@/types';

interface BarChartProps {
  data: WeeklyData[];
}

export default function BarChart({ data }: BarChartProps) {
  const max = Math.max(...data.map((d) => d.v));
  return (
    <div className="bar-chart">
      {data.map((d, i) => (
        <div key={i} className="bar-col">
          <div
            className={`bar-rect${d.v === max ? ' hi' : ''}`}
            style={{ height: `${(d.v / max) * 100}%` }}
          />
          <div className="bar-day">{d.d}</div>
        </div>
      ))}
    </div>
  );
}
