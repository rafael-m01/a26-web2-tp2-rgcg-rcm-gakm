/**
 * Lit et décode une valeur JSON du localStorage.
 * @param {string} cle clé de stockage
 * @returns {*} valeur décodée, ou null si la clé n'existe pas
 */
export const lire = (cle) => JSON.parse(localStorage.getItem(cle));

/**
 * Encode une valeur en JSON et l'écrit dans le localStorage.
 * @param {string} cle clé de stockage
 * @param {*} valeur valeur à enregistrer
 */
export const ecrire = (cle, valeur) => localStorage.setItem(cle, JSON.stringify(valeur));