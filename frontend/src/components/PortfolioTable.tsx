import { useMemo, useState } from 'react';
import { ArrowUpDown } from 'lucide-react';
import { InvestmentRow } from './InvestmentTable';

export type AssetFilter = 'Tous' | 'ETF' | 'Action' | 'Crypto';

interface PortfolioTableProps {
  rows: InvestmentRow[];
  filter: AssetFilter;
  onFilterChange: (filter: AssetFilter) => void;
  selectedTicker?: string | null;
  onSelect?: (row: InvestmentRow) => void;
}

const typeColor: Record<string, string> = {
  ETF: 'text-budget',
  Action: 'text-invest',
  Crypto: 'text-automation',
};

const PortfolioTable = ({ rows, filter, onFilterChange, selectedTicker, onSelect }: PortfolioTableProps) => {
  const [sortKey, setSortKey] = useState<'ticker' | 'pnl'>('ticker');
  const [direction, setDirection] = useState<'asc' | 'desc'>('asc');

  const filtered = useMemo(() => {
    if (filter === 'Tous') return rows;
    return rows.filter((row) => row.type === filter);
  }, [rows, filter]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      if (sortKey === 'ticker') {
        return direction === 'asc' ? a.ticker.localeCompare(b.ticker) : b.ticker.localeCompare(a.ticker);
      }
      const pnlA = a.quantity * (a.currentPrice - a.avgPrice);
      const pnlB = b.quantity * (b.currentPrice - b.avgPrice);
      return direction === 'asc' ? pnlA - pnlB : pnlB - pnlA;
    });
  }, [filtered, sortKey, direction]);

  const handleSort = (key: 'ticker' | 'pnl') => {
    if (sortKey === key) {
      setDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setDirection('asc');
    }
  };

  return (
    <div className="rounded-[32px] border border-white/10 bg-black/30 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(['Tous', 'ETF', 'Action', 'Crypto'] as AssetFilter[]).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => onFilterChange(option)}
              className={`rounded-full px-3 py-1 text-xs ${filter === option ? 'bg-invest text-white' : 'text-white/60 border border-white/10'}`}
            >
              {option}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => handleSort(sortKey === 'ticker' ? 'pnl' : 'ticker')} className="flex items-center gap-2 text-xs text-white/70">
          <ArrowUpDown className="h-4 w-4" /> Trier par {sortKey === 'ticker' ? 'P&L' : 'Ticker'} ({direction})
        </button>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-white/50">
            <tr>
              <th className="px-4 pb-3">Ticker</th>
              <th className="px-4 pb-3">Type</th>
              <th className="px-4 pb-3">Secteur</th>
              <th className="px-4 pb-3">Quantité</th>
              <th className="px-4 pb-3">PM</th>
              <th className="px-4 pb-3">Cours</th>
              <th className="px-4 pb-3">P&L</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {sorted.map((row) => {
              const pnl = row.quantity * (row.currentPrice - row.avgPrice);
              const positive = pnl >= 0;
              const active = selectedTicker === row.ticker;
              return (
                <tr
                  key={row.ticker}
                  className={`cursor-pointer text-white/80 transition hover:bg-white/5 ${active ? 'bg-white/10' : ''}`}
                  onClick={() => onSelect?.(row)}
                >
                  <td className="px-4 py-3 font-semibold">{row.ticker}</td>
                  <td className={`px-4 py-3 font-semibold ${row.type ? typeColor[row.type] : 'text-white/60'}`}>{row.type ?? '—'}</td>
                  <td className="px-4 py-3">{row.sector || '—'}</td>
                  <td className="px-4 py-3">{row.quantity}</td>
                  <td className="px-4 py-3">€{row.avgPrice.toLocaleString('fr-FR')}</td>
                  <td className="px-4 py-3">€{row.currentPrice.toLocaleString('fr-FR')}</td>
                  <td className={`px-4 py-3 font-semibold ${positive ? 'text-emerald-300' : 'text-rose-300'}`}>
                    {positive ? '+' : ''}€{pnl.toFixed(2)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PortfolioTable;
