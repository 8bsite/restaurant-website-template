'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** The opening section: data-loop is "on" while the hero is on screen, "off" after it leaves (the scene's loops read it). */
export default function OpeningSection(props: ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);
  const [loop, setLoop] = useState<'on' | 'off' | undefined>(undefined);
  useEffect(() => {
    const hero = ref.current?.querySelector('.op__hero');
    if (!hero || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) setLoop(entry.isIntersecting ? 'on' : 'off'); });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);
  return <section ref={ref} {...props} data-loop={loop} />;
}
