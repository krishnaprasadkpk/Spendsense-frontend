import type { Category } from '@/types';

interface DonutChartProps {
  data: Category[];
}

export default function DonutChart({ data }: DonutChartProps) {
  const s = 110, cx = 55, cy = 55, r = 42, sw = 9;
  const circ = 2 * Math.PI * r;
  let off = 0;
  const slices = data.map((d) => {
    const len = (d.pct / 100) * circ;
    const sl = { ...d, da: `${len - 1.2} ${circ - len + 1.2}`, do: -off };
    off += len;
    return sl;
  });

  return (
    <div className="donut-svg-wrap">
      <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--b2)" strokeWidth={sw} />
        {slices.map((sl, i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={sl.color}
            strokeWidth={sw}
            strokeDasharray={sl.da}
            strokeDashoffset={sl.do}
            style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
          />
        ))}
      </svg>
      <div className="donut-ct">
        <div className="donut-ct-val">₹14.1k</div>
        <div className="donut-ct-lbl">spent</div>
      </div>
    </div>
  );
}
