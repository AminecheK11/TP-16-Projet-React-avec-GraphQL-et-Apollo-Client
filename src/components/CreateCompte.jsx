import { useState } from 'react';
import { useMutation } from '@apollo/client';
import { SAVE_COMPTE } from '../graphql/mutations';
import { TypeCompte } from '../graphql/types';
import { errorMessage } from '../utils/format';

export default function CreateCompte({ onCreated }) {
  const [solde, setSolde] = useState('');
  const [type, setType] = useState(TypeCompte.COURANT);
  const [feedback, setFeedback] = useState('');
  const [saveCompte, { loading }] = useMutation(SAVE_COMPTE, {
    refetchQueries: ['GetAllComptes', 'GetTotalSolde'],
    awaitRefetchQueries: true,
  });

  async function handleSubmit(event) {
    event.preventDefault();
    setFeedback('');
    const amount = Number(solde);
    if (!Number.isFinite(amount) || amount < 0) {
      setFeedback('Saisissez un solde initial positif ou nul.');
      return;
    }
    try {
      const { data } = await saveCompte({ variables: { compte: { solde: amount, type } } });
      setSolde('');
      setType(TypeCompte.COURANT);
      onCreated?.(data.saveCompte.id);
    } catch (error) {
      setFeedback(errorMessage(error));
    }
  }

  return (
    <section id="nouveau-compte" className="panel p-6 sm:p-7">
      <div className="section-eyebrow">NOUVEAU COMPTE</div>
      <h2 className="section-title mt-2">Ouvrir un compte</h2>
      <p className="mt-2 text-sm leading-6 text-slate-500">Ajoutez un compte courant ou épargne à votre espace.</p>
      <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
        <fieldset>
          <legend className="field-label">Type de compte</legend>
          <div className="mt-2 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
            {Object.values(TypeCompte).map((option) => (
              <button key={option} type="button" onClick={() => setType(option)}
                aria-pressed={type === option}
                className={`rounded-lg px-3 py-2.5 text-sm font-bold transition ${type === option ? 'bg-white text-ink shadow-sm' : 'text-slate-500 hover:text-ink'}`}>
                {option === TypeCompte.COURANT ? 'Courant' : 'Épargne'}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="block">
          <span className="field-label">Solde initial</span>
          <span className="relative mt-2 block">
            <input className="field-input pr-16" type="number" min="0" step="0.01" inputMode="decimal"
              value={solde} onChange={(event) => setSolde(event.target.value)} placeholder="0,00" required />
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-extrabold text-slate-400">MAD</span>
          </span>
        </label>
        {feedback && <p className="form-error" role="alert">{feedback}</p>}
        <button className="primary-button w-full" type="submit" disabled={loading}>
          {loading ? 'Création en cours…' : 'Créer le compte'} <span aria-hidden="true">↗</span>
        </button>
      </form>
    </section>
  );
}
