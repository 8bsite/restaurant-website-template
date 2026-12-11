import type { CSSProperties } from 'react';

/** bar: dark bar section: drinks and small plates with prices, two bar photos */
export default function Bar() {
  return (
    <section id="bar" data-8b-section="bar">
      <div className="br__grid">
        <div className="br__text">
          <h2 className="m-text-2 br__title" data-8b-motion="flush" style={{ '--len': "10" } as CSSProperties}>After five</h2>
          <p className="m-text br__lede">At five the coffee machine goes quiet and the bar takes the terrace. Glasses are poured short and cold, and the kitchen sends small plates until midnight.</p>
          <div className="br__card">
            <div className="br__group">
              <h3 className="m-text-3">Glasses</h3>
              <ul data-8b-items=":scope > li">
                <li className="br__item">
                  <p className="m-text-5">Ombrelle spritz</p>
                  <p className="m-text-4">Bitter orange, prosecco, soda</p>
                  <p className="m-text-5 br__price">
                    <data value="11">11</data>
                  </p>
                </li>
                <li className="br__item">
                  <p className="m-text-5">Vermouth on ice</p>
                  <p className="m-text-4">Red or white, a green olive</p>
                  <p className="m-text-5 br__price">
                    <data value="9">9</data>
                  </p>
                </li>
                <li className="br__item">
                  <p className="m-text-5">Negroni</p>
                  <p className="m-text-4">Gin, bitter, sweet vermouth</p>
                  <p className="m-text-5 br__price">
                    <data value="12">12</data>
                  </p>
                </li>
                <li className="br__item">
                  <p className="m-text-5">White by the glass</p>
                  <p className="m-text-4">Whatever the house is pouring this week</p>
                  <p className="m-text-5 br__price">
                    <data value="7">7</data>
                  </p>
                </li>
              </ul>
            </div>
            <div className="br__group">
              <h3 className="m-text-3">Small plates</h3>
              <ul data-8b-items=":scope > li">
                <li className="br__item">
                  <p className="m-text-5">Fried sardines</p>
                  <p className="m-text-4">Lemon, flaky salt</p>
                  <p className="m-text-5 br__price">
                    <data value="9">9</data>
                  </p>
                </li>
                <li className="br__item">
                  <p className="m-text-5">Warm olives</p>
                  <p className="m-text-4">Orange zest, thyme</p>
                  <p className="m-text-5 br__price">
                    <data value="5">5</data>
                  </p>
                </li>
                <li className="br__item">
                  <p className="m-text-5">Anchovy toast</p>
                  <p className="m-text-4">Cultured butter, chives</p>
                  <p className="m-text-5 br__price">
                    <data value="8">8</data>
                  </p>
                </li>
                <li className="br__item">
                  <p className="m-text-5">Three cheeses</p>
                  <p className="m-text-4">Honey, walnut bread</p>
                  <p className="m-text-5 br__price">
                    <data value="14">14</data>
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="br__photos">
          <figure className="br__photo" data-8b-motion="cut" style={{ '--cut-delay': "0s" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1629274535685-846d95e04095?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YmFydGVuZGVyJTIwcG91cmluZyUyMGNvY2t0YWlsfGVufDF8MXx8fDE3OTEzMjIxOTd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=660&amp;q=60" alt="A bartender pours a red cocktail from a shaker into a coupe on the bar" width="1600" height="1929" loading="lazy" />
          </figure>
          <figure className="br__photo" data-8b-motion="cut" style={{ '--cut-delay': "0.08s" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1670819917515-0bf72062d670?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8YmFydGVuZGVyJTIwcG91cmluZyUyMGNvY2t0YWlsfGVufDF8MXx8fDE3OTEzMjIxOTd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=380&amp;q=60" alt="A pale cocktail with a citrus wheel being poured in a dim bar" width="1600" height="2000" loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  );
}
