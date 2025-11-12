import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const articles = [
  {
    id: 1,
    title: 'Microsoft dépasse ses prévisions IA',
    ticker: 'MSFT',
    summary: 'Azure AI progresse de 32 % QoQ. Impact attendu sur ton allocation tech.',
    impact: '+3 % potentiel sur ton exposition MSFT.',
    category: 'Tech',
    source: 'Reuters · 10 nov',
  },
  {
    id: 2,
    title: 'Airbus augmente ses cadences',
    ticker: 'AIR',
    summary: 'Le carnet de commandes long-courriers soutient la visibilité 2025.',
    impact: 'Position défensive : conserve et surveille les marges.',
    category: 'Industrie',
    source: 'Les Échos · 9 nov',
  },
  {
    id: 3,
    title: 'ETF Monde : rotation vers les valeurs value',
    ticker: 'ETF-WLTH',
    summary: 'Les flux mensuels basculent vers les ETF value, réduisant la volatilité.',
    impact: 'FinanAI recommande +5 % sur ETF Monde, -2 % sur crypto.',
    category: 'ETF',
    source: 'Bloomberg · 8 nov',
  },
];

const filters = ['Tous', 'Tech', 'Industrie', 'ETF'];

const NewsPage = () => {
  const [filter, setFilter] = useState('Tous');

  const filteredArticles = filter === 'Tous' ? articles : articles.filter((article) => article.category === filter);

  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-white/10 bg-black/30 p-5 text-white/80">
        <p className="text-xs uppercase tracking-[0.4em] text-white/60">News personnalisées</p>
        <p className="mt-2 text-sm">FinanAI surveille les flux financiers liés à tes positions et résume l’impact potentiel.</p>
      </section>

      <div className="flex flex-wrap gap-2 text-xs">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={`rounded-full border border-white/10 px-3 py-1 ${filter === item ? 'bg-news text-white' : 'text-white/70'}`}
          >
            {item}
          </button>
        ))}
        <button type="button" className="ml-auto rounded-full border border-white/10 px-3 py-1 text-white/70" onClick={() => toast('Flux complet bientôt disponible')}>
          Tout voir
        </button>
      </div>

      <section className="grid gap-4 lg:grid-cols-2">
        {filteredArticles.map((article) => (
          <motion.article
            key={article.id}
            className="rounded-[28px] border border-white/10 bg-white/5 p-5 text-sm text-white/80"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center justify-between text-xs text-white/50">
              <span>{article.source}</span>
              <span className="text-white/70">{article.ticker}</span>
            </div>
            <h3 className="mt-2 text-lg font-semibold text-white">{article.title}</h3>
            <p className="mt-2">{article.summary}</p>
            <p className="mt-2 text-white">Impact IA : {article.impact}</p>
            <button type="button" className="mt-3 text-xs text-news hover:underline">
              L’IA recommande : attendre la clôture trimestrielle avant réallocation.
            </button>
          </motion.article>
        ))}
      </section>
    </div>
  );
};

export default NewsPage;
