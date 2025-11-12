interface ProgressProps {
  value: number;
}

const Progress = ({ value }: ProgressProps) => (
  <div className="h-2 w-full rounded-full bg-white/10">
    <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
  </div>
);

export default Progress;
