const NAV_HEIGHT = 64;

let frame = 0;
let stopListening: (() => void) | null = null;

const cancel = () => {
  cancelAnimationFrame(frame);
  frame = 0;
  stopListening?.();
  stopListening = null;
};

// Native smooth scrolling takes longer the further it goes and stutters on iOS Safari.
// This runs one fixed-length ease-out animation instead, and hands control back to the
// user the moment they touch, wheel or press a key.
export function smoothScrollTo(targetY: number) {
  cancel();

  const startY = window.scrollY;
  const distance = targetY - startY;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || Math.abs(distance) < 2) {
    window.scrollTo({ top: targetY, behavior: 'instant' });
    return;
  }

  const duration = Math.min(700, Math.max(400, Math.abs(distance) * 0.15));
  const start = performance.now();
  const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

  const events = ['wheel', 'touchstart', 'keydown', 'mousedown'] as const;
  events.forEach((name) => window.addEventListener(name, cancel, { passive: true, once: true }));
  stopListening = () => events.forEach((name) => window.removeEventListener(name, cancel));

  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    window.scrollTo({ top: startY + distance * easeOutQuart(t), behavior: 'instant' });
    if (t < 1) {
      frame = requestAnimationFrame(step);
    } else {
      cancel();
    }
  };
  frame = requestAnimationFrame(step);
}

export function scrollToElement(element: HTMLElement) {
  const top = element.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT;
  smoothScrollTo(top);
}
