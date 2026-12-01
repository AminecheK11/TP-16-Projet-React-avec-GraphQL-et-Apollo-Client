import { useQuery } from '@apollo/client';
import { GET_ALL_TRANSACTIONS, GET_COMPTE_TRANSACTIONS } from '../graphql/queries';
import { errorMessage, money, shortDate } from '../utils/format';

export default function TransactionList({ selectedId, onClearFilter }) {
  const { data, loading, error, refetch } = useQuery(selectedId ? GET_COMPTE_TRANSACTIONS : GET_ALL_TRANSACTIONS,
    { variables: selectedId ? { id: selectedId } : undefined });
  const transactions = selectedId ? data?.compteTransactions : data?.allTransactions;
  const ordered = [...(transactions || [])].reverse();
  return (
    <section id="transactions" className="panel p-6 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div><div className="section-eyebrow">ACTIVITÉ RÉCENTE</div><h2 className="section-title mt-2">Transactions</h2></div>
        <button className="subtle-button" type="button" onClick={() => refetch()} aria-label="Actualiser les transactions">↻ <span className="hidden sm:inline">Actualiser</span></button>
      </div>
      {selectedId && <button type="button" onClick={onClearFilter} className="mt-4 rounded-full bg-mint px-3 py-1.5 text-xs font-bold text-forest">Compte #{selectedId} ×</button>}
      {loading && !data && <p className="mt-6 text-sm text-slate-500">Chargement des transactions…</p>}
      {error && <p className="form-error mt-5" role="alert">{errorMessage(error)}</p>}
      {!loading && !error && ordered.length === 0 && <div className="empty-state mt-6">Aucune transaction à afficher.</div>}
      {ordered.length > 0 && <div className="mt-5 divide-y divide-slate-100">
        {ordered.map((transaction) => <div key={transaction.id} className="flex items-center gap-3 py-4">
          <div className={`movement-icon ${transaction.type === 'RETRAIT' ? 'movement-out' : ''}`}>{transaction.type === 'DEPOT' ? '↙' : '↗'}</div>
          <div className="min-w-0 flex-1"><div className="font-bold text-ink">{transaction.type === 'DEPOT' ? 'Dépôt reçu' : 'Retrait effectué'}</div>
            <div className="mt-0.5 text-xs text-slate-500">Compte #{transaction.compte.id} · {shortDate(transaction.date)}</div></div>
          <div className={`whitespace-nowrap text-sm font-extrabold ${transaction.type === 'RETRAIT' ? 'text-ink' : 'text-forest'}`}>
            {transaction.type === 'RETRAIT' ? '−' : '+'}{money(transaction.montant)}
          </div>
        </div>)}
      </div>}
    </section>
  );
}
