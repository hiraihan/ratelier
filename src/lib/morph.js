import { prefersStill } from './swing';

/** Membesarkan satu benda menjadi benda lain lewat View Transitions; tanpa dukungannya, langsung berganti. */
export function morph(from, to, change) {
  if (!document.startViewTransition || prefersStill()) {
    change();
    return;
  }
  from.style.viewTransitionName = 'contoh';
  const transition = document.startViewTransition(() => {
    change();
    from.style.viewTransitionName = '';
    to.style.viewTransitionName = 'contoh';
  });
  transition.finished.finally(() => {
    to.style.viewTransitionName = '';
  });
}
