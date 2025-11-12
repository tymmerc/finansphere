interface LogEntry {
  time: string;
  message: string;
  status: 'success' | 'warning' | 'error';
}

interface AutomationLogsProps {
  entries: LogEntry[];
}

const statusColor = {
  success: 'text-automation',
  warning: 'text-amber-300',
  error: 'text-rose-400',
};

const AutomationLogs = ({ entries }: AutomationLogsProps) => (
  <div className="rounded-[32px] border border-white/10 bg-black/30 p-6">
    <p className="text-xs uppercase tracking-[0.4em] text-white/60">Logs & Historique IA</p>
    <div className="mt-4 space-y-3">
      {entries.map((log) => (
        <div key={log.time + log.message} className="rounded-2xl bg-white/5 p-4">
          <div className="flex items-center justify-between text-xs text-white/60">
            <span>{log.time}</span>
            <span className={statusColor[log.status]}>{log.status === 'success' ? 'OK' : log.status === 'warning' ? 'Alerte' : 'Erreur'}</span>
          </div>
          <p className="mt-2 text-sm font-semibold text-white">{log.message}</p>
        </div>
      ))}
    </div>
  </div>
);

export default AutomationLogs;
