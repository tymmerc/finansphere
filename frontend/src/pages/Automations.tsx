import { CloudCog, Database, PlugZap, Server } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import AutomationHeader from '../components/AutomationHeader';
import WorkflowList from '../components/WorkflowList';
import IntegrationsGrid from '../components/IntegrationsGrid';
import AutomationLogs from '../components/AutomationLogs';
import ExportsPanel from '../components/ExportsPanel';
import PlanProjectionChart from '../components/PlanProjectionChart';

interface AutomationsPageProps {
  compactMode?: boolean;
}

const workflows = [
  { name: 'Trade Republic Sync', lastRun: '10h45', status: 'online' as const, description: 'Positions, valorisation, secteurs' },
  { name: 'n8n Budget Push', lastRun: '06h00', status: 'online' as const, description: 'Webhooks IA → base' },
  { name: 'Discord Weekly Digest', lastRun: 'Lundi 09h', status: 'error' as const, description: 'Résumé IA sur Discord' },
];

const integrations = [
  { icon: <PlugZap className="h-5 w-5 text-automation" />, label: 'n8n', status: 'Connecté', detail: '4 workflows actifs' },
  { icon: <Server className="h-5 w-5 text-blue-400" />, label: 'Trade Republic', status: 'Connecté', detail: 'API simulée OAuth' },
  { icon: <Database className="h-5 w-5 text-amber-300" />, label: 'Airtable', status: 'En veille', detail: 'Sync 1/jour' },
  { icon: <CloudCog className="h-5 w-5 text-white" />, label: 'Notion', status: 'Bientôt', detail: 'Plan hebdo IA' },
];

const logEntries = [
  { time: '10:45', message: 'Sync Trade Republic → 12 positions mises à jour', status: 'success' as const },
  { time: '09:12', message: 'FinanAI allocation envoyée vers Airtable', status: 'success' as const },
  { time: '06:00', message: 'n8n cron budget: délai API', status: 'warning' as const },
];

const AutomationsPage = ({ compactMode = false }: AutomationsPageProps) => {
  const [syncing, setSyncing] = useState<string | null>(null);

  const handleResync = (name: string) => {
    setSyncing(name);
    setTimeout(() => {
      toast.success(`Synchronisation ${name} terminée`);
      setSyncing(null);
    }, 1200);
  };

  const handleCreate = () => toast('Nouveau workflow : configure ton trigger dans n8n.');

  return (
    <div className={compactMode ? 'space-y-6' : 'space-y-10'}>
      <section id="automations-workflows" className="space-y-6">
        <AutomationHeader onCreate={handleCreate} />
        <WorkflowList items={workflows} syncing={syncing} onResync={handleResync} />
      </section>

      <section id="automations-services" className="grid gap-6 lg:grid-cols-2">
        <IntegrationsGrid items={integrations} />
        <PlanProjectionChart data={Array.from({ length: 12 }).map((_, idx) => ({ month: `${idx + 1}`, value: 2000 + idx * 120 }))} accent="automation" />
      </section>

      <section id="automations-logs" className="grid gap-6 lg:grid-cols-2">
        <AutomationLogs entries={logEntries} />
        <ExportsPanel
          items={[
            {
              label: 'Airtable sync',
              hint: 'Push budgets → Airtable Base',
              detail: 'Dernier : hier 14h',
              onExport: () => toast.success('Export Airtable déclenché'),
            },
            {
              label: 'Notion finance hub',
              hint: 'Plan hebdo IA',
              detail: 'Dernier : ce matin',
              onExport: () => toast.success('Export Notion déclenché'),
            },
            {
              label: 'Export CSV',
              hint: 'Format trimestriel',
              detail: 'Dernier : samedi',
              onExport: () => toast.success('CSV téléchargé'),
            },
          ]}
        />
      </section>
    </div>
  );
};

export default AutomationsPage;
