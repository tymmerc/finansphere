export interface InvestmentRow {
  ticker: string;
  quantity: number;
  avgPrice: number;
  currentPrice: number;
  sector?: string;
  type?: 'ETF' | 'Action' | 'Crypto';
}

interface Props {
  rows: InvestmentRow[];
  onSelect?: (row: InvestmentRow) => void;
  activeTicker?: string | null;
}

const typeColor: Record<string, string> = {
  ETF: 'text-budget',
  Action: 'text-invest',
  Crypto: 'text-automation',
};

const InvestmentTable = ({ rows, onSelect, activeTicker }: Props) => (
  <div className="overflow-x-auto rounded-[28px] border border-white/5 bg-black/30">
    <table className="w-full text-sm">
      <thead className="text-left text-white/60">
        <tr>
          <th className="px-4 pb-3 font-medium">Ticker</th>
          <th className="px-4 pb-3 font-medium">Type</th>
          <th className="px-4 pb-3 font-medium">Secteur</th>
          <th className="px-4 pb-3 font-medium">Quantité</th>
          <th className="px-4 pb-3 font-medium">PM</th>
          <th className="px-4 pb-3 font-medium">Cours</th>
          <th className="px-4 pb-3 font-medium">P/L</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-white/5">
        {rows.map((row) => {
          const pnl = row.quantity * (row.currentPrice - row.avgPrice);
          const positive = pnl >= 0;
          const active = activeTicker === row.ticker;
          return (
            <tr
              key={row.ticker}
              className={`cursor-pointer text-white/80 transition hover:bg-white/5 ${active ? 'bg-white/10' : ''}`}
              onClick={() => onSelect?.(row)}
            >
              <td className="px-4 py-3 font-semibold">{row.ticker}</td>
              <td className={`px-4 py-3 font-semibold ${row.type ? typeColor[row.type] : 'text-white/60'}`}>
                {row.type || '—'}
              </td>
              <td className="px-4 py-3">{row.sector || '—'}</td>
              <td className="px-4 py-3">{row.quantity}</td>
              <td className="px-4 py-3">€{row.avgPrice.toLocaleString()}</td>
              <td className="px-4 py-3">€{row.currentPrice.toLocaleString()}</td>
              <td className={`px-4 py-3 font-semibold ${positive ? 'text-emerald-300' : 'text-rose-300'}`}>
                {positive ? '+' : ''}
                €{pnl.toFixed(2)}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);

export default InvestmentTable;
