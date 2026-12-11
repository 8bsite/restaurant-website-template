import type { CSSProperties } from 'react';

/** day: opening hours as a horizontal track of five services, ground going from day to night (demo: Lunch, Coffee hour, Aperitivo, Dinner, Last glass) (animation: scene:day) */
export default function Day() {
  return (
    <section id="day" data-8b-section="day">
      <div className="dy__pin">
        <div className="dy__head">
          <h2 className="m-text-2 dy__title" style={{ '--len': "16" } as CSSProperties}>Noon to midnight</h2>
          <p className="m-text">The house changes five times a day. The card, the light and the music follow the clock; the tables stay where they are.</p>
        </div>
        <ol className="dy__track" data-8b-items=":scope > li" data-8b-fixed="5">
          <li className="dy__panel">
            <p className="m-text-3 dy__time">12:00–15:00</p>
            <h3 className="m-text-2 dy__name">Lunch</h3>
            <p className="m-text dy__text">The full brasserie card. Shellfish on ice, a pasta from the pass, the fish of the day with whatever the market sent.</p>
            <figure className="dy__photo">
              <img src="https://images.unsplash.com/photo-1710775694428-5f6e66ae6a4c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bXVzc2VscyUyMG92ZXJoZWFkfGVufDF8MHx8fDE3OTEzMjIxNDV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=640&amp;q=60" alt="A white plate of mussels with grilled bread and a slice of lemon" width="1600" height="1067" loading="lazy" />
            </figure>
          </li>
          <li className="dy__panel">
            <p className="m-text-3 dy__time">15:00–17:00</p>
            <h3 className="m-text-2 dy__name">Coffee hour</h3>
            <p className="m-text dy__text">Espresso, a slice of lemon tart, the terrace in half shade. The kitchen rests; the coffee keeps going.</p>
            <figure className="dy__photo">
              <img src="https://images.unsplash.com/photo-1622192308862-8032a315dd16?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZXNwcmVzc28lMjBhbmQlMjB0YXJ0JTIwb24lMjB0YWJsZXxlbnwxfDJ8fHwxNzkxMzIyMTc3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="Two espresso cups on red and yellow saucers and a small plate of biscuits on a pale wooden table" width="1600" height="1600" loading="lazy" />
            </figure>
          </li>
          <li className="dy__panel">
            <p className="m-text-3 dy__time">17:00–19:30</p>
            <h3 className="m-text-2 dy__name">Aperitivo</h3>
            <p className="m-text dy__text">Spritz, vermouth on ice, olives warmed with orange zest and a plate of fried sardines to share.</p>
            <figure className="dy__photo">
              <img src="https://images.unsplash.com/photo-1682159173219-b0d72e875b25?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c3ByaXR6JTIwY29ja3RhaWwlMjBzaGFkb3d8ZW58MXwxfHx8MTc5MTMyMjEyOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="A hand holding a red spritz over a marble table in evening sun" width="1600" height="2400" loading="lazy" />
            </figure>
          </li>
          <li className="dy__panel">
            <p className="m-text-3 dy__time">19:30–23:00</p>
            <h3 className="m-text-2 dy__name">Dinner</h3>
            <p className="m-text dy__text">The card again, now by candlelight. Book ahead for the terrace on warm nights.</p>
            <figure className="dy__photo">
              <img src="https://images.unsplash.com/photo-1772479020020-9bd8d2f577d0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y2FuZGxlJTIwZGlubmVyJTIwdGFibGUlMjByZXN0YXVyYW50JTIwbmlnaHR8ZW58MXwwfHx8MTc5MTMyMjE3OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=640&amp;q=60" alt="A candlelit dinner table with plates of pasta and salad" width="1600" height="1067" loading="lazy" />
            </figure>
          </li>
          <li className="dy__panel">
            <p className="m-text-3 dy__time">23:00–00:00</p>
            <h3 className="m-text-2 dy__name">Last glass</h3>
            <p className="m-text dy__text">The kitchen closes and the bar keeps a short card of cheese, anchovy toast and something to finish the night.</p>
            <figure className="dy__photo">
              <img src="https://images.unsplash.com/photo-1786520403993-e1dfdc0864b5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2FuZGxlJTIwZGlubmVyJTIwdGFibGUlMjByZXN0YXVyYW50JTIwbmlnaHR8ZW58MXwwfHx8MTc5MTMyMjE3OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=640&amp;q=60" alt="A bottle and a glass on a dark table against the last light over the rooftops" width="1600" height="1067" loading="lazy" />
            </figure>
          </li>
        </ol>
      </div>
    </section>
  );
}
