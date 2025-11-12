import { useState } from 'react';
import toast from 'react-hot-toast';

const recommendations = [
  {
    title: 'Budget équilibré',
    detail: 'Ce mois-ci, tu restes 6 % sous ton plafond de dépenses. Continue à prioriser logement + lifestyle.',
  },
  {
    title: 'Avant les vacances',
    detail: 'Renforce ton épargne vacances de 150 € d’ici fin juin pour lisser tes sorties.',
  },
  {
    title: 'Investissements',
    detail: 'Ton rendement moyen baisse de 2 % à cause du drawdown crypto. Rééquilibre avec ETF Monde.',
  },
];

const history = [
  { date: 'Mai 2025', message: 'FinanAI : réduction Lifestyle de 5 % appliquée.' },
  { date: 'Avr 2025', message: 'Conseil : +100 € mensuels sur plan ETF monde.' },
  { date: 'Mar 2025', message: 'Rappel : stabiliser dépenses transport (objectif atteint).' },
];

const AssistantPage = () => {
  const [loading, setLoading] = useState(false);

  const handleAnalyze = () => {
    setLoading(true);
    setTimeout(() => {
      toast.success('Analyse en cours... tu recevras un nouveau plan IA dans la minute.');
      setLoading(false);
    }, 800);
  };

  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-white/10 bg-black/30 p-5">
        <p className="text-xs uppercase tracking-[0.4em] text-white/60">Résumé IA</p>
        <p className="mt-3 text-sm text-white/80">Ton budget est plus équilibré que le mois précédent. Ton taux d’épargne progresse de 2 points et ton plan d’investissement reste sur cible.</p>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        {recommendations.map((item) => (
          <div key={item.title} className="rounded-[28px] border border-white/10 bg-white/5 p-5 text-sm text-white/80">
            <p className="text-xs uppercase tracking-[0.4em] text-white/60">{item.title}</p>
            <p className="mt-2">{item.detail}</p>
          </div>
        ))}
      </section>

      <section className="rounded-[28px] border border-white/10 bg-black/30 p-5 text-sm text-white/70">
        <p className="text-xs uppercase tracking-[0.4em] text-white/60">Historique des suggestions</p>
        <ul className="mt-3 space-y-3">
          {history.map((entry) => (
            <li key={entry.date} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs text-white/50">{entry.date}</p>
              <p className="mt-1 text-white">{entry.message}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-[28px] border border-white/10 bg-white/5 p-5 text-sm text-white/80">
        <p className="text-xs uppercase tracking-[0.4em] text-white/60">Analyser ma situation</p>
        <p className="mt-2">FinanAI passera en revue ton salaire, tes dépenses et ton portefeuille pour générer un plan adapté.</p>
        <button
          type="button"
          disabled={loading}
          className="mt-4 rounded-full bg-automation/20 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
          onClick={handleAnalyze}
        >
          {loading ? 'Analyse...' : 'Analyser maintenant'}
        </button>
      </section>
    </div>
  );
};

export default AssistantPage;
