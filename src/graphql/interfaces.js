/** @typedef {{id: string, solde: number, soldeActuel: number, dateCreation: string, type: 'COURANT'|'EPARGNE'}} Compte */
/** @typedef {{id: string, montant: number, date: string, type: 'DEPOT'|'RETRAIT', compte: {id: string}}} Transaction */
/** @typedef {{count: number, sum: number, average: number}} SoldeStats */
/** @typedef {{count: number, sumDepots: number, sumRetraits: number}} TransactionStats */
/** @typedef {{solde: number, type: 'COURANT'|'EPARGNE'}} CompteRequest */
/** @typedef {{compteId: string, montant: number, type: 'DEPOT'|'RETRAIT'}} TransactionRequest */

// Le TP fournit des exemples d'interfaces TypeScript dans un fichier .js.
// Ces typedef JSDoc conservent un projet JavaScript valide et documenté.
export {};
