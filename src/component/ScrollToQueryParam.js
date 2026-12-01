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

    let frame;
    let timer;
    let observer;
    const stop = () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      observer?.disconnect();
      window.removeEventListener('load', start);
      USER_EVENTS.forEach((e) => window.removeEventListener(e, stop));
    };

    function start() {
      scroll();
      observer = new ResizeObserver(scroll);
      observer.observe(target.closest('article') ?? document.body);
      timer = setTimeout(stop, SETTLE_MS);
    }

    USER_EVENTS.forEach((e) => window.addEventListener(e, stop, { passive: true }));
    if (document.readyState === 'complete') {
      frame = requestAnimationFrame(start);
    } else {
      window.addEventListener('load', start, { once: true });
    }
    return stop;
  }, [param, targetId]);

  return null;
}
