const COPIED_STATE_MS = 1600;
const TOAST_VISIBLE_MS = 1800;

async function copyToClipboard(text: string): Promise<void> {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}

export function initCopyButtons(): void {
  const toast = document.getElementById('copy-toast');
  const buttons = document.querySelectorAll<HTMLButtonElement>('.copy-btn[data-copy]');
  let toastTimer: number | undefined;

  buttons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;

      try {
        await copyToClipboard(value);
        btn.classList.add('is-copied');
        window.setTimeout(() => btn.classList.remove('is-copied'), COPIED_STATE_MS);

        if (toast) {
          toast.textContent = `Copied ${value}`;
          toast.classList.add('is-visible');
          window.clearTimeout(toastTimer);
          toastTimer = window.setTimeout(
            () => toast.classList.remove('is-visible'),
            TOAST_VISIBLE_MS
          );
        }
      } catch {
        return;
      }
    });
  });
}
