import { useEffect } from 'react';

const SETTLE_MS = 10000;
const USER_EVENTS = ['wheel', 'touchstart', 'keydown', 'mousedown'];

export default function ScrollToQueryParam({ param, targetId }) {
  useEffect(() => {
    if (!new URLSearchParams(window.location.search).get(param)) return undefined;
    const target = document.getElementById(targetId);
    if (!target) return undefined;

    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    const scroll = () => target.scrollIntoView({ behavior, block: 'start' });

    document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
      if (target.compareDocumentPosition(img) & Node.DOCUMENT_POSITION_PRECEDING) img.loading = 'eager';
    });

    let observer;
    const frame = requestAnimationFrame(() => {
      scroll();
      observer = new ResizeObserver(scroll);
      observer.observe(target.closest('article') ?? document.body);
    });
    const timer = setTimeout(stop, SETTLE_MS);

    function stop() {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      observer?.disconnect();
      USER_EVENTS.forEach((e) => window.removeEventListener(e, stop));
    }

    USER_EVENTS.forEach((e) => window.addEventListener(e, stop, { passive: true }));
    return stop;
  }, [param, targetId]);

  return null;
}
