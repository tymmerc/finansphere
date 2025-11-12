import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import BudgetPage from './pages/Budget';
import InvestmentsPage from './pages/Investments';
import AssistantPage from './pages/Assistant';
import NewsPage from './pages/News';

const tabs = [
  { id: 'budget', label: 'Budget', color: 'bg-budget text-white' },
  { id: 'investments', label: 'Investissements', color: 'bg-invest text-white' },
  { id: 'assistant', label: 'Assistant IA', color: 'bg-automation text-white' },
  { id: 'news', label: 'Actualités', color: 'bg-news text-white' },
] as const;

type TabId = (typeof tabs)[number]['id'];

const App = () => {
  const [activeTab, setActiveTab] = useState<TabId>('budget');

  const pageContent = useMemo(() => {
    switch (activeTab) {
      case 'investments':
        return <InvestmentsPage />;
      case 'assistant':
        return <AssistantPage />;
      case 'news':
        return <NewsPage />;
      case 'budget':
      default:
        return <BudgetPage />;
    }
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-[#0e0b1d] via-[#1a1334] to-[#070511]" />
      <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-6 px-4 py-6 md:px-8 md:py-10">
        <header className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-[0_0_30px_rgba(139,92,246,0.2)] backdrop-blur">
          <p className="text-xs uppercase tracking-[0.4em] text-white/60">FinanSphere v4</p>
          <h1 className="font-display text-3xl font-semibold text-white">Budget · Investissements · Assistant IA</h1>
          <p className="mt-2 text-sm text-white/70">Visualise ton cashflow, ton portefeuille et les recommandations IA en un seul endroit.</p>
          <nav className="mt-6 flex flex-wrap gap-3">
            {tabs.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    active ? `${tab.color} shadow-[0_0_25px_rgba(248,250,255,0.2)]` : 'text-white/70 hover:text-white'
                  }`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </header>
        <section className="rounded-[32px] border border-white/10 bg-white/5 p-4 shadow-[0_0_30px_rgba(139,92,246,0.15)] md:p-6">
          <AnimatePresence mode="wait">
            <motion.div key={activeTab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
              {pageContent}
            </motion.div>
          </AnimatePresence>
        </section>
      </main>
    </div>
  );
};

export default App;
