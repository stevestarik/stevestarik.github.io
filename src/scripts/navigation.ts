const DESKTOP_BREAKPOINT = 900;
const DESKTOP_SPY_OFFSET = 140;
const MOBILE_SPY_OFFSET = 120;
const CLICK_LOCK_DURATION_MS = 700;
const BOTTOM_THRESHOLD_PX = 24;

export function ensureCleanStartPosition(): void {
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  if (window.location.hash) {
    const cleanUrl = window.location.pathname + window.location.search;
    history.replaceState(null, '', cleanUrl);
  }

  if (window.scrollY > 0) {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }
}

export function initNavigation(reducedMotion: boolean): void {
  const root = document.documentElement;
  const progressBar = document.getElementById('scroll-progress');
  const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-section]'));
  const navButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-nav-target]'));

  let activeId = sections[0]?.dataset.section ?? '';
  let lockUntil = 0;
  let scrollFramePending = false;

  const setActiveNav = (id: string): void => {
    if (!id || id === activeId) return;
    activeId = id;

    navButtons.forEach((btn) => {
      const isMatch = btn.dataset.navTarget === id;
      btn.classList.toggle('is-active', isMatch);

      if (isMatch) {
        btn.setAttribute('aria-current', 'location');
      } else {
        btn.removeAttribute('aria-current');
      }
    });
  };

  const updateProgress = (): void => {
    if (!progressBar) return;
    const scrollable = root.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(Math.max(window.scrollY / scrollable, 0), 1) : 0;
    progressBar.style.transform = `scaleX(${ratio})`;
  };

  const updateScrollSpy = (): void => {
    if (Date.now() < lockUntil || sections.length === 0) return;

    const atBottom = window.innerHeight + window.scrollY >= root.scrollHeight - BOTTOM_THRESHOLD_PX;
    if (atBottom) {
      const lastId = sections[sections.length - 1]?.dataset.section;
      if (lastId) setActiveNav(lastId);
      return;
    }

    const offset = window.innerWidth >= DESKTOP_BREAKPOINT ? DESKTOP_SPY_OFFSET : MOBILE_SPY_OFFSET;
    let current = sections[0]?.dataset.section ?? '';

    for (const section of sections) {
      if (section.getBoundingClientRect().top <= offset) {
        current = section.dataset.section ?? current;
      }
    }

    setActiveNav(current);
  };

  const onScroll = (): void => {
    if (scrollFramePending) return;
    scrollFramePending = true;
    requestAnimationFrame(() => {
      scrollFramePending = false;
      updateProgress();
      updateScrollSpy();
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });

  navButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.navTarget;
      const target = targetId ? document.getElementById(targetId) : null;
      if (!target || !targetId) return;

      lockUntil = Date.now() + CLICK_LOCK_DURATION_MS;
      setActiveNav(targetId);

      target.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });

      if (targetId === 'main-content') {
        target.focus({ preventScroll: true });
      } else if (!reducedMotion) {
        target.classList.remove('is-targeted');
        void target.offsetWidth;
        target.classList.add('is-targeted');
      }
    });
  });

  updateProgress();
  updateScrollSpy();
}
