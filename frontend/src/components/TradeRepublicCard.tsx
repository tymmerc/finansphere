import Button from '../ui/button';

interface Props {
  connected: boolean;
  lastSync?: string;
}

const TradeRepublicCard = ({ connected, lastSync }: Props) => (
  <div className="rounded-3xl border border-primary/40 bg-primary/10 p-6 shadow-glow">
    <p className="text-sm uppercase tracking-[0.3em] text-primary">Trade Republic</p>
    <h2 className="mt-2 text-2xl font-semibold">Portfolio Sync</h2>
    <p className="mt-2 text-white/70">Automatically mirror your positions, value, and sector mix.</p>
    <div className="mt-4 flex items-center gap-3 text-sm">
      <span className={`h-3 w-3 rounded-full ${connected ? 'bg-emerald-400' : 'bg-rose-400'}`} />
      {connected ? 'Connected' : 'Disconnected'} {lastSync && `· Updated ${lastSync}`}
    </div>
    <Button className="mt-6 w-full">{connected ? 'Resync now' : 'Connect Trade Republic'}</Button>
  </div>
);

export default TradeRepublicCard;
