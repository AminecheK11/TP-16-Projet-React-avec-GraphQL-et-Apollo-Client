import { useEffect, useState } from 'react';
import { useMutation, useQuery } from '@apollo/client';
import { ADD_TRANSACTION } from '../graphql/mutations';
import { GET_ALL_COMPTES } from '../graphql/queries';
import { TypeTransaction } from '../graphql/types';
import { errorMessage, money } from '../utils/format';

export default function TransactionForm({ selectedId, onCreated }) {
  const { data } = useQuery(GET_ALL_COMPTES);
  const comptes = data?.allComptes || [];
  const [compteId, setCompteId] = useState('');
  const [type, setType] = useState(TypeTransaction.DEPOT);
  const [montant, setMontant] = useState('');
  const [feedback, setFeedback] = useState('');
  const [success, setSuccess] = useState('');
  const [addTransaction, { loading }] = useMutation(ADD_TRANSACTION, {
    refetchQueries: ['GetAllComptes', 'GetCompteById', 'GetTotalSolde', 'GetAllTransactions', 'GetCompteTransactions', 'GetTransactionStats'],
    awaitRefetchQueries: true,
  });

  useEffect(() => {
    if (selectedId) setCompteId(selectedId);
  }, [selectedId]);

  const selected = comptes.find((compte) => compte.id === compteId);

  async function handleSubmit(event) {
    event.preventDefault();
    setFeedback('');
    setSuccess('');
    const amount = Number(montant);
    if (!compteId) return setFeedback('Sélectionnez un compte.');
    if (!Number.isFinite(amount) || amount <= 0) return setFeedback('Saisissez un montant supérieur à zéro.');
    if (type === TypeTransaction.RETRAIT && selected && amount > selected.soldeActuel) return setFeedback('Solde insuffisant pour ce retrait.');
    try {
      await addTransaction({ variables: { transaction: { compteId, montant: amount, type } } });
      setMontant('');
      setSuccess(type === TypeTransaction.DEPOT ? 'Dépôt enregistré.' : 'Retrait enregistré.');
      onCreated?.(compteId);
    } catch (error) {
      setFeedback(errorMessage(error));
    }
  }

  return (
    <section id="operation" className="panel p-6 sm:p-7">
      <div className="section-eyebrow">MOUVEMENTS</div><h2 className="section-title mt-2">Nouvelle opération</h2>
      <p className="mt-2 text-sm leading-6 text-slate-500">Déposez ou retirez des fonds en quelques secondes.</p>
      <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
        <fieldset><legend className="field-label">Type d’opération</legend>
          <div className="mt-2 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
            {Object.values(TypeTransaction).map((option) => <button key={option} type="button" onClick={() => { setType(option); setFeedback(''); }} aria-pressed={type === option}
              className={`rounded-lg px-3 py-2.5 text-sm font-bold transition ${type === option ? 'bg-white text-ink shadow-sm' : 'text-slate-500 hover:text-ink'}`}>
              {option === TypeTransaction.DEPOT ? '↙  Dépôt' : '↗  Retrait'}
            </button>)}
          </div>
        </fieldset>
        <label className="block"><span className="field-label">Compte concerné</span>
          <select className="field-input mt-2" value={compteId} onChange={(event) => setCompteId(event.target.value)} required>
            <option value="">Sélectionner un compte</option>
            {comptes.map((compte) => <option key={compte.id} value={compte.id}>#{compte.id} · {compte.type === 'EPARGNE' ? 'Épargne' : 'Courant'} · {money(compte.soldeActuel)}</option>)}
          </select>
        </label>
        <label className="block"><span className="field-label">Montant</span><span className="relative mt-2 block">
          <input className="field-input pr-16" type="number" min="0.01" step="0.01" inputMode="decimal" value={montant}
            onChange={(event) => setMontant(event.target.value)} placeholder="0,00" required />
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-extrabold text-slate-400">MAD</span>
        </span></label>
        {selected && <p className="text-xs text-slate-500">Disponible : <strong className="text-ink">{money(selected.soldeActuel)}</strong></p>}
        {feedback && <p className="form-error" role="alert">{feedback}</p>}
        {success && <p className="form-success" role="status">{success}</p>}
        <button className="primary-button w-full" type="submit" disabled={loading || comptes.length === 0}>
          {loading ? 'Enregistrement…' : 'Valider l’opération'} <span aria-hidden="true">↗</span>
        </button>
      </form>
    </section>
  );
}
