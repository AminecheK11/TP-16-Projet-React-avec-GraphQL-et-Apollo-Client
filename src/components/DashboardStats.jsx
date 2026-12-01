import { useQuery } from '@apollo/client';
import { GET_TOTAL_SOLDE, GET_TRANSACTION_STATS } from '../graphql/queries';
import { money } from '../utils/format';

export default function DashboardStats() {
  const balance = useQuery(GET_TOTAL_SOLDE);
  const movements = useQuery(GET_TRANSACTION_STATS);
  const total = balance.data?.totalSolde;
  const stats = movements.data?.transactionStats;
  return (
    <section aria-label="Statistiques" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <div className="stat-card stat-card-main"><span className="stat-label text-white/70">Solde total</span><strong className="stat-value text-white">{money(total?.sum)}</strong><span className="stat-foot text-white/70">Sur {total?.count ?? '—'} compte{total?.count > 1 ? 's' : ''}</span><span className="stat-watermark">◌</span></div>
      <div className="stat-card"><span className="stat-label">Solde moyen</span><strong className="stat-value">{money(total?.average)}</strong><span className="stat-foot">Par compte actif</span><span className="stat-symbol bg-mint text-forest">≈</span></div>
      <div className="stat-card"><span className="stat-label">Total des dépôts</span><strong className="stat-value">{money(stats?.sumDepots)}</strong><span className="stat-foot">Flux entrants</span><span className="stat-symbol bg-mint text-forest">↙</span></div>
      <div className="stat-card"><span className="stat-label">Total des retraits</span><strong className="stat-value">{money(stats?.sumRetraits)}</strong><span className="stat-foot">{stats?.count ?? '—'} opération{stats?.count > 1 ? 's' : ''} au total</span><span className="stat-symbol bg-orange-100 text-orange-700">↗</span></div>
    </section>
  );
}
