import type { Theme } from '../types/cv';

const STORAGE_KEY = 'theme';
const VIEW_TRANSITION_MS = 650;
const FALLBACK_FADE_MS = 400;

function persistTheme(theme: Theme): void {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    return;
  }
}

function shouldUseViewTransition(): boolean {
  return (
    typeof document.startViewTransition === 'function' &&
    window.matchMedia('(min-width: 901px) and (pointer: fine)').matches
  );
}

export function initThemeToggle(): void {
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  if (!themeBtn) return;

  let fadeTimer: number | undefined;

  const syncAriaLabel = (theme: Theme): void => {
    themeBtn.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
    );
  };

  const applyTheme = (next: Theme): void => {
    root.setAttribute('data-theme', next);
    persistTheme(next);
    syncAriaLabel(next);
  };

  syncAriaLabel(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  themeBtn.addEventListener('click', () => {
    const next: Theme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';

    if (shouldUseViewTransition()) {
      const rect = themeBtn.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      root.classList.add('is-vt');
      const transition = document.startViewTransition(() => applyTheme(next));

      transition.ready
        .then(() => {
          root.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: VIEW_TRANSITION_MS,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)',
            }
          );
        })
        .catch(() => {});

      transition.finished.finally(() => {
        root.classList.remove('is-vt');
      });
    } else {
      root.classList.add('is-theme-fading');
      void root.offsetWidth;
      applyTheme(next);
      window.clearTimeout(fadeTimer);
      fadeTimer = window.setTimeout(() => root.classList.remove('is-theme-fading'), FALLBACK_FADE_MS);
    }
  });
}
