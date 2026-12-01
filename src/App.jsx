import { useState } from 'react';
import DashboardStats from './components/DashboardStats';
import CompteList from './components/CompteList';
import CreateCompte from './components/CreateCompte';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';

function Brand() {
  return <div className="flex items-center gap-3"><div className="brand-mark" aria-hidden="true"><span>◈</span></div>
    <div><div className="font-display text-2xl leading-none tracking-tight">atlas<span className="text-emerald-300">.</span></div><div className="mt-1 text-[9px] font-extrabold tracking-[.32em] text-white/50">BANQUE DIGITALE</div></div>
  </div>;
}

export default function App() {
  const [selectedId, setSelectedId] = useState(null);
  return <div className="min-h-screen lg:flex">
    <aside className="sidebar lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[260px] lg:flex-none lg:flex-col">
      <div className="flex items-center justify-between lg:block"><Brand /><span className="rounded-full border border-white/20 px-3 py-1 text-[10px] font-bold tracking-wider text-emerald-200 lg:hidden">TP 16</span></div>
      <div className="mt-10 hidden text-[10px] font-extrabold tracking-[.22em] text-white/40 lg:block">ESPACE CLIENT</div>
      <nav aria-label="Navigation principale" className="mt-6 flex gap-2 overflow-x-auto lg:flex-col lg:gap-1">
        <a className="nav-link nav-link-active" href="#accueil"><span aria-hidden="true">◫</span> Vue d’ensemble</a>
        <a className="nav-link" href="#comptes"><span aria-hidden="true">▣</span> Comptes</a>
        <a className="nav-link" href="#transactions"><span aria-hidden="true">⇄</span> Transactions</a>
        <a className="nav-link" href="#nouveau-compte"><span aria-hidden="true">＋</span> Nouveau compte</a>
      </nav>
      <div className="mt-auto hidden rounded-2xl border border-white/10 bg-white/5 p-4 lg:block"><div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-300/20 text-emerald-200">⌘</div><div className="text-sm font-bold">Piloté par GraphQL</div><p className="mt-1 text-xs leading-5 text-white/50">Comptes et opérations synchronisés avec l’API du TP15.</p></div>
      <div className="mt-8 hidden border-t border-white/10 pt-5 text-xs text-white/40 lg:block">Architecture Microservices · TP16</div>
    </aside>

    <main id="accueil" className="min-w-0 flex-1 px-4 pb-16 pt-8 sm:px-8 lg:px-10 lg:pt-10 xl:px-12">
      <div className="mx-auto max-w-[1380px]">
        <header className="flex flex-wrap items-start justify-between gap-5"><div><div className="section-eyebrow">TABLEAU DE BORD <span className="mx-2 text-slate-300">/</span> VUE GÉNÉRALE</div>
          <h1 className="mt-3 font-display text-4xl tracking-tight text-ink sm:text-5xl">Bonjour, bienvenue <span className="text-forest">✳</span></h1>
          <p className="mt-3 text-sm text-slate-500">Une vue claire sur vos comptes, soldes et derniers mouvements.</p></div>
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-mint font-extrabold text-forest">A</div><div><div className="text-xs font-extrabold text-ink">Espace Atlas</div><div className="text-[11px] text-slate-500">Gestion bancaire</div></div></div>
        </header>

        <div className="mt-8"><DashboardStats /></div>
        <div className="mt-7 grid items-start gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(330px,0.9fr)]">
          <div className="space-y-6"><CompteList selectedId={selectedId} onSelect={setSelectedId} /><TransactionList selectedId={selectedId} onClearFilter={() => setSelectedId(null)} /></div>
          <div className="space-y-6"><CreateCompte onCreated={setSelectedId} /><TransactionForm selectedId={selectedId} onCreated={setSelectedId} /></div>
        </div>
        <footer className="mt-10 flex flex-wrap justify-between gap-2 border-t border-slate-200 pt-5 text-[11px] text-slate-400"><span>Atlas Banque · Démonstration pédagogique</span><span>React · Apollo Client · GraphQL · Tailwind CSS</span></footer>
      </div>
    </main>
  </div>;
}
