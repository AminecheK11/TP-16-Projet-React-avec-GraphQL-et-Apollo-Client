import { useQuery } from '@apollo/client';
import { GET_ALL_COMPTES, GET_COMPTE_BY_ID } from '../graphql/queries';
import { errorMessage, money, shortDate } from '../utils/format';

function CompteDetails({ id }) {
  const { data, loading, error } = useQuery(GET_COMPTE_BY_ID, { variables: { id } });
  if (loading) return <p className="mt-4 text-sm text-slate-500">Chargement du compte…</p>;
  if (error) return <p className="form-error mt-4" role="alert">{errorMessage(error)}</p>;
  const compte = data?.compteById;
  if (!compte) return <p className="mt-4 text-sm text-slate-500">Compte introuvable.</p>;
  return (
    <div className="mt-5 grid gap-3 border-t border-slate-100 pt-5 sm:grid-cols-3">
      <div><span className="detail-label">Identifiant</span><strong className="detail-value">#{compte.id}</strong></div>
      <div><span className="detail-label">Ouvert le</span><strong className="detail-value">{shortDate(compte.dateCreation)}</strong></div>
      <div><span className="detail-label">Solde initial</span><strong className="detail-value">{money(compte.solde)}</strong></div>
    </div>
  );
}

export default function CompteList({ selectedId, onSelect }) {
  const { data, loading, error, refetch } = useQuery(GET_ALL_COMPTES);
  const comptes = data?.allComptes || [];
  return (
    <section id="comptes" className="panel p-6 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div><div className="section-eyebrow">VOTRE PORTEFEUILLE</div><h2 className="section-title mt-2">Mes comptes</h2></div>
        <button className="subtle-button" type="button" onClick={() => refetch()} aria-label="Actualiser les comptes">↻ <span className="hidden sm:inline">Actualiser</span></button>
      </div>
      {loading && !data && <p className="mt-6 text-sm text-slate-500">Chargement des comptes…</p>}
      {error && <p className="form-error mt-5" role="alert">{errorMessage(error)}</p>}
      {!loading && !error && comptes.length === 0 && <div className="empty-state mt-6">Aucun compte pour le moment. Créez votre premier compte à droite.</div>}
      {comptes.length > 0 && <div className="mt-6 space-y-3">
        {comptes.map((compte) => {
          const selected = selectedId === compte.id;
          return <article key={compte.id} className={`account-card ${selected ? 'account-card-active' : ''}`}>
            <button className="w-full text-left" type="button" onClick={() => onSelect(selected ? null : compte.id)} aria-expanded={selected}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3"><span className={`account-icon ${compte.type === 'EPARGNE' ? 'account-icon-savings' : ''}`}>{compte.type === 'EPARGNE' ? '✦' : '▣'}</span>
                  <div><h3 className="font-extrabold text-ink">Compte {compte.type === 'EPARGNE' ? 'épargne' : 'courant'}</h3><p className="mt-0.5 text-xs text-slate-500">N° {String(compte.id).padStart(4, '0')}</p></div></div>
                <span className="text-sm text-slate-400" aria-hidden="true">{selected ? '−' : '+'}</span>
              </div>
              <div className="mt-5 flex items-end justify-between gap-3"><div><span className="detail-label">Solde disponible</span><div className="mt-1 text-xl font-extrabold tracking-tight text-ink">{money(compte.soldeActuel)}</div></div><span className="text-xs font-bold text-forest">Détails →</span></div>
            </button>
            {selected && <CompteDetails id={compte.id} />}
          </article>;
        })}
      </div>}
    </section>
  );
}
