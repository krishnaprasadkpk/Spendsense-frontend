interface BadgeProps {
  cat: string;
}

export default function Badge({ cat }: BadgeProps) {
  return <span className={`badge b-${cat.toLowerCase()}`}>{cat}</span>;
}
