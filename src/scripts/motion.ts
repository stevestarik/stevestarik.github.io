const REVEAL_SELECTOR = '[data-reveal], .cv-entry__body li';
const STAGGER_STEP_MS = 45;
const MAX_STAGGER_MS = 220;

export function initMotion(reducedMotion: boolean): void {
  const root = document.documentElement;
  requestAnimationFrame(() => root.classList.add('is-loaded'));

  const targets = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
  if (targets.length === 0) return;

  if (reducedMotion || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      let batchIndex = 0;

      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target as HTMLElement;
        if (!el.style.getPropertyValue('--reveal-delay')) {
          const delay = Math.min(batchIndex * STAGGER_STEP_MS, MAX_STAGGER_MS);
          el.style.setProperty('--reveal-delay', `${delay}ms`);
        }

        el.classList.add('is-visible');
        observer.unobserve(el);
        batchIndex += 1;
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}
