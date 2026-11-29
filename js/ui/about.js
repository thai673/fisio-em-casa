import { store } from '../store.js';
import { show } from '../router.js';

export function sobreBack() {
  show(store.state.role === 'physio' ? 's-physio-perfil' : 's-perfil');
}
