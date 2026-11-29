import { store } from '../store.js';
import { getInitials } from '../utils.js';

export function renderPhysioProfile() {
  const nome = store.state.physioName || 'Dra. Ana Ribeiro';
  const av = document.getElementById('phperfil-avatar');
  if (av) av.textContent = getInitials(nome, 'AR');
  const nm = document.getElementById('phperfil-nome');
  if (nm) nm.textContent = nome;
}
