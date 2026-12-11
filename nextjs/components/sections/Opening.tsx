import type { CSSProperties } from 'react';
import OpeningSection from '@/components/ui/OpeningSection';

/** opening: first screen: huge wordmark, full-bleed dish photo, Book a table; then the menus intro and a photo pair (demo: brasserie and bar) (animation: scene:opening) */
export default function Opening() {
  return (
    <OpeningSection id="opening" data-8b-section="opening">
      <div className="op__hero">
        <div className="op__band">
          <h1 className="m-text-2 op__mark" style={{ '--len': "8" } as CSSProperties}>
            <span className="op__mark-in">Ombrelle</span>
          </h1>
        </div>
        <div className="op__photo">
          <div className="op__frame">
            <img src="https://images.unsplash.com/photo-1717251883191-9a1411878790?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8b3lzdGVycyUyMG9uJTIwaWNlJTIwb3ZlcmhlYWR8ZW58MXwwfHx8MTc5MTMyMjE3MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="Oysters on crushed ice with lemon wedges in a round pan on a white slatted table, seen from above" width="1600" height="1067" fetchPriority="high" />
          </div>
          <div className="op__light" aria-hidden="true" />
          <div className="op__shade" aria-hidden="true">
            <div className="op__shade-in">
              <div className="op__shade-sway">
                <div className="op__shade-disc" />
              </div>
            </div>
          </div>
          <p className="op__label m-text-2">Brasserie<br />&amp; bar</p>
          <div className="op__cta">
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Book a table</span>
            </a>
            {" "}
            <p className="m-text-3">14 Linden Square<br />Noon to midnight, daily</p>
          </div>
        </div>
      </div>
      <div className="op__next">
        <div className="op__intro">
          <h2 className="m-text-2 op__title" style={{ '--len': "9" } as CSSProperties}><span className="line">Two</span> <span className="line">menus</span></h2>
          <div className="op__copy">
            <p className="m-text">One kitchen, two services. From noon the brasserie sends out shellfish on ice, pasta from the pass and the fish that came in at dawn. From five the bar takes the terrace: spritz, vermouth and small plates until the last glass.</p>
            {" "}
            <a className="m-link" href="#carte">Explore the menus</a>
          </div>
        </div>
        <div className="op__pair">
          <figure>
            <div className="op__shot">
              <img src="https://images.unsplash.com/photo-1626232441076-a2a5ada2256a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8b2N0b3B1cyUyMGRpc2h8ZW58MXwxfHx8MTc5MTMyMjE0OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=640&amp;q=60" alt="Grilled octopus with dots of saffron aioli on a blue glazed plate" width="1600" height="2400" loading="lazy" />
            </div>
            <figcaption>
              <span className="m-text-3">Brasserie</span>
              <span className="m-text-3">12:00–15:00 · 19:30–23:00</span>
            </figcaption>
          </figure>
          <figure>
            <div className="op__shot">
              <img src="https://images.unsplash.com/photo-1694830730275-407b17c52508?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Y29ja3RhaWwlMjBnbGFzcyUyMGhhcmQlMjBzaGFkb3d8ZW58MXwxfHx8MTc5MTMyMjE0N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=640&amp;q=60" alt="A ribbed wine glass casting long shadows across a white table in low sun" width="1600" height="2400" loading="lazy" />
            </div>
            <figcaption>
              <span className="m-text-3">Bar</span>
              <span className="m-text-3">17:00–00:00</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </OpeningSection>
  );
}
