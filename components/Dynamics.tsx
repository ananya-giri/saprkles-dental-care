'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function Dynamics() {
  const pathname = usePathname();
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups: Array<() => void> = [];
    // letter-stagger headlines (visible by default; animation only decorates)
    if (!reduced) {
      document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((el) => {
        if (el.dataset.done) return;
        el.dataset.done = '1';
        const walk = (node: Node) => {
          [...node.childNodes].forEach((child) => {
            if (child.nodeType === 3) {
              const frag = document.createDocumentFragment();
              [...(child.textContent || '')].forEach((ch, i) => {
                const s = document.createElement('span');
                s.textContent = ch === ' ' ? '\u00a0' : ch;
                s.style.display = 'inline-block';
                s.animate(
                  [{ transform: 'translateY(46px) rotate(4deg)', opacity: 0 },
                   { transform: 'none', opacity: 1 }],
                  { duration: 700, delay: i * 34, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' },
                );
                frag.appendChild(s);
              });
              node.replaceChild(frag, child);
            } else if (child.nodeType === 1 && (child as HTMLElement).tagName !== 'BR') walk(child);
          });
        };
        walk(el);
      });
      // scroll reveals: threshold 0 + failsafe, never gates visibility
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) {
          (e.target as HTMLElement).animate(
            [{ transform: 'translateY(34px)', opacity: 0 }, { transform: 'none', opacity: 1 }],
            { duration: 750, easing: 'cubic-bezier(.22,1,.36,1)' });
          io.unobserve(e.target);
        }
      }), { threshold: 0, rootMargin: '0px 0px -6% 0px' });
      document.querySelectorAll('.rv').forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
      // 3D tilt + glare on cards (fine pointer only)
      if (matchMedia('(pointer:fine)').matches) {
        document.querySelectorAll<HTMLElement>('.tilt').forEach((el) => {
          const move = (e: MouseEvent) => {
            const r = el.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - .5;
            const y = (e.clientY - r.top) / r.height - .5;
            el.style.transform = `perspective(1000px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-4px)`;
          };
          const leave = () => { el.style.transform = ''; };
          el.addEventListener('mousemove', move);
          el.addEventListener('mouseleave', leave);
          cleanups.push(() => { el.removeEventListener('mousemove', move); el.removeEventListener('mouseleave', leave); });
        });
      }
      // sparkles
      const sparks: HTMLElement[] = [];
      for (let i = 0; i < 16; i++) {
        const s = document.createElement('i');
        s.className = 'spark';
        s.style.left = `${(i * 61) % 100}vw`;
        s.style.top = `${18 + ((i * 37) % 68)}vh`;
        s.style.animationDuration = `${5 + (i % 5)}s`;
        s.style.animationDelay = `${(i % 7) * .7}s`;
        document.body.appendChild(s); sparks.push(s);
      }
      cleanups.push(() => sparks.forEach((s) => s.remove()));
    }
    // jiggly booking buttons, alternating
    document.querySelectorAll<HTMLElement>('.jiggle-me').forEach((el, i) => {
      el.classList.add('jiggle');
      el.style.animationDelay = `${(i % 2) * 1.6}s`;
    });
    return () => cleanups.forEach((f) => f());
  }, [pathname]);
  return null;
}
