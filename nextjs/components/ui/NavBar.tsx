'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#opening', label: 'Home' },
  { href: '#carte', label: 'Menu' },
  { href: '#about', label: 'About' },
  { href: '#terrace', label: 'Terrace' },
  { href: '#contact', label: 'Book a table' }
];

type Bar = { state: 'top' | 'shown' | 'hidden'; form: 'full' | 'compact' };

/** navigation: header: wordmark, section links; compact bar on scroll up; phone menu overlay */
export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [bar, setBar] = useState<Bar>({ state: 'top', form: 'full' });
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  // The bar hides while scrolling down and returns on scrolling up; it is full at the top, compact elsewhere.
  useEffect(() => {
    let last = scrollY, turn = scrollY, dir = 0;
    const set = (state: Bar['state']) => setBar(prev => ({ state, form: state === 'hidden' ? prev.form : state === 'top' ? 'full' : 'compact' }));
    const update = () => {
      const y = scrollY;
      const d = y - last;
      if (d !== 0) {
        const nd = d > 0 ? 1 : -1;
        if (nd !== dir) { dir = nd; turn = last; }
      }
      last = y;
      if (y < 60) set('top');
      else if (dir > 0 && y - turn > 40) set('hidden');
      else if (dir < 0 && turn - y > 24) set('shown');
    };
    addEventListener('scroll', update, { passive: true });
    set(scrollY < 60 ? 'top' : 'shown');
    return () => removeEventListener('scroll', update);
  }, []);

  // Opening moves focus to the first link of the menu.
  useEffect(() => {
    if (open) menu.current?.querySelector<HTMLElement>('a')?.focus();
  }, [open]);

  const change = (next: boolean) => {
    setOpen(next);
    if (next) window.motionKit?.wheel?.stop();
    else { window.motionKit?.wheel?.start(); toggle.current?.focus(); }
  };

  const changeRef = useRef(change);
  changeRef.current = change;
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') changeRef.current(false); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header id="nav" data-8b-section="navigation" data-state={bar.state} data-form={bar.form}>
      <div className="nav__bar">
        <a className="nav__mark m-text-2" href="#opening" aria-label="Ombrelle, back to the top">Ombrelle</a>
        {" "}
        <nav aria-label="Main">
          <ul className="nav__list" data-8b-items=":scope > li">
            {LINKS.map((link, i) => (
              <li key={link.href}>
                <a className="m-link-2" href={link.href} aria-current={i === 0 ? 'page' : undefined}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        {" "}
        <button className="nav__toggle m-text-3" type="button" aria-expanded={open} aria-controls="menu" ref={toggle} onClick={() => change(!open)}>Menu</button>
      </div>
      <div className="nav__menu" id="menu" hidden={!open} ref={menu} onClick={event => { if ((event.target as Element).closest('a')) { setOpen(false); window.motionKit?.wheel?.start(); } }}>
        <div className="nav__menu-top">
          <p className="m-text-3">Ombrelle — brasserie &amp; bar</p>
          {" "}
          <button className="nav__close m-text-3" type="button" onClick={() => change(false)}>Close</button>
        </div>
        <ul className="nav__menu-list" data-8b-items=":scope > li">
          {LINKS.map(link => (
            <li key={link.href}>
              <a className="m-text-2" href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <p className="m-text-4">14 Linden Square · open daily 12:00–00:00</p>
      </div>
    </header>
  );
}
