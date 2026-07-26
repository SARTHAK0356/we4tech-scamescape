/** Transient bottom-of-screen confirmation (GDD §7.8: "Saved to Knowledge Library 📚 (n/N)"). */

export function showToast(message: string, durationMs = 2500): void {
  const root = document.getElementById('ui-root');
  if (!root) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  root.appendChild(toast);
  setTimeout(() => toast.remove(), durationMs);
}
