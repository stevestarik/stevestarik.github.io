const REVEAL_SELECTOR = '[data-reveal]';

export function initMotion(reducedMotion: boolean): void {
  if (reducedMotion || !('IntersectionObserver' in window)) return;

  const targets = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
  const belowFold = targets.filter((el) => el.getBoundingClientRect().top >= window.innerHeight - 20);
  if (belowFold.length === 0) return;

  belowFold.forEach((el) => el.classList.add('will-reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
  );

  belowFold.forEach((el) => observer.observe(el));
}
