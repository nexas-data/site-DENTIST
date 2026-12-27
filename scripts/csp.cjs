// Regulile de securitate pentru scripturi (CSP). Site-ul încarcă totul de pe domeniul lui.
// style-src are nevoie de 'unsafe-inline' pentru atributele style din pagină; scripturile nu au.
const pagina = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'";
// frame-ancestors merge doar în antetul trimis de server.
module.exports = { pagina, antet: pagina + "; frame-ancestors 'self'" };
