interface ProgressBarProps {
  value?: number;
  max?: number;
  color?: 'indigo' | 'green' | 'rose';
}

export default function ProgressBar({ value = 0, max = 100, color = 'indigo' }: ProgressBarProps) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  const bar =
    color === 'green' ? 'bg-green-600' : color === 'rose' ? 'bg-rose-600' : 'bg-indigo-600';

  return (
    <div className="w-full bg-slate-200 rounded-full h-2">
      <div className={`${bar} h-2 rounded-full transition-all`} style={{ width: `${pct}%` }} />
    </div>
  );
}