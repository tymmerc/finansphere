interface ExportItem {
  label: string;
  detail: string;
  hint: string;
  onExport: () => void;
}

interface ExportsPanelProps {
  items: ExportItem[];
}

const ExportsPanel = ({ items }: ExportsPanelProps) => (
  <div className="rounded-[32px] border border-white/10 bg-black/30 p-6">
    <p className="text-xs uppercase tracking-[0.4em] text-white/60">Exports</p>
    <div className="mt-4 space-y-3">
      {items.map((item) => (
        <button
          key={item.label}
          type="button"
          onClick={item.onExport}
          className="flex w-full items-center justify-between rounded-2xl bg-white/5 p-4 text-left text-sm text-white/80 hover:bg-white/10"
        >
          <div>
            <p className="font-semibold text-white">{item.label}</p>
            <p className="text-xs text-white/60">{item.hint}</p>
          </div>
          <span className="text-xs text-white/50">{item.detail}</span>
        </button>
      ))}
    </div>
  </div>
);

export default ExportsPanel;
