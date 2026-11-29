let toastTimer = null;

export function showToast(message, type = 'info') {
  const toast = document.getElementById('app-toast');
  if (!toast) return;
  toast.textContent = message;
  toast.className = `app-toast show ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.className = 'app-toast';
  }, 2400);
}
