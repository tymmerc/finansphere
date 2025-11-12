interface Props {
  score: number;
  history: number[];
  profile: string;
}

const FinanceScoreGauge = ({ score, history, profile }: Props) => (
  <div className="rounded-3xl border border-white/5 bg-gradient-to-br from-secondary to-black/60 p-6">
    <p className="text-sm uppercase tracking-[0.3em] text-white/60">Finance score</p>
    <div className="mt-6 flex flex-col items-center justify-center gap-4 md:flex-row">
      <div
        className="grid h-44 w-44 place-items-center rounded-full border border-white/10"
        style={{
          background: `conic-gradient(#34d399 ${score * 100}%, rgba(255,255,255,0.1) ${score * 100}%)`,
        }}
      >
        <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-black/80">
          <p className="text-3xl font-bold">{Math.round(score * 100)}</p>
          <p className="text-xs uppercase tracking-widest text-white/60">/100</p>
        </div>
      </div>
      <div className="space-y-3 text-sm text-white/70">
        <p className="text-white">Profile: {profile}</p>
        <ul className="space-y-2">
          {history.map((value, index) => (
            <li key={`hist-${index}`} className="flex items-center gap-2">
              <span className="text-xs text-white/40">M-{history.length - index}</span>
              <div className="h-1 flex-1 rounded-full bg-white/10">
                <div className="h-full rounded-full bg-primary" style={{ width: `${value * 100}%` }} />
              </div>
              <span>{Math.round(value * 100)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

export default FinanceScoreGauge;
