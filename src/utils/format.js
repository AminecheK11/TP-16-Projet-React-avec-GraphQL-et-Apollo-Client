export const money = (value) => new Intl.NumberFormat('fr-MA', {
  style: 'currency',
  currency: 'MAD',
  maximumFractionDigits: 2,
}).format(Number(value) || 0);

export const shortDate = (value) => {
  if (!value) return '—';
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat('fr-MA', {
    day: '2-digit', month: 'short', year: 'numeric',
  }).format(date);
};

export const errorMessage = (error) => error?.graphQLErrors?.[0]?.message ||
  (error?.networkError ? 'Connexion à l’API GraphQL impossible. Vérifiez que le TP15 tourne sur le port 8082.' : error?.message || 'Une erreur est survenue.');
