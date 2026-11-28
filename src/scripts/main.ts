import { initCopyButtons } from './clipboard';
import { initMotion } from './motion';
import { ensureCleanStartPosition, initNavigation } from './navigation';
import { initThemeToggle } from './theme';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

ensureCleanStartPosition();
initMotion(reducedMotion);
initNavigation(reducedMotion);
initThemeToggle();
initCopyButtons();
