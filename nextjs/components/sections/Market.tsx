import type { CSSProperties } from 'react';

/** market: five ingredients or suppliers with photos and where each goes on the menu (demo: the day's deliveries) (animation: scene:market) */
export default function Market() {
  return (
    <section id="market" data-8b-section="market">
      <div className="mk__head">
        <h2 className="m-text-2 mk__title" style={{ '--len': "12" } as CSSProperties}>This morning</h2>
        <p className="m-text">What arrives at the kitchen door before seven decides half of the card. This is what came in today and where you will find it.</p>
      </div>
      <ul className="mk__spread" data-8b-items=":scope > li" data-8b-fixed="5">
        <li className="mk__item" style={{ '--market-figure-mk-print-rotate-from': "-7deg" } as CSSProperties}>
          <figure className="mk__print">
            <img src="https://images.unsplash.com/photo-1643790270274-587ff60144ee?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZnJlc2glMjBmaXNoJTIwb24lMjBpY2V8ZW58MXwyfHx8MTc5MTMyMjE5NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=550&amp;q=60" alt="Fresh sardines on crushed ice in a dark bowl, seen from above" width="1600" height="1621" loading="lazy" />
          </figure>
          <div className="mk__note">
            <p className="m-text-5">Sardines</p>
            <p className="m-text-4">Night boats from the harbour</p>
            <p className="m-text-4">Fried, on the bar card</p>
          </div>
        </li>
        <li className="mk__item" style={{ '--market-figure-mk-print-rotate-from': "5deg" } as CSSProperties}>
          <figure className="mk__print">
            <img src="https://images.unsplash.com/photo-1527325752894-f1b38b396f40?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHRvbWF0b2VzJTIwdG9wJTIwdmlld3xlbnwxfDJ8fHwxNzkxMzIyMTk2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="A branch of cherry tomatoes on a grey plate, seen from above" width="1600" height="1600" loading="lazy" />
          </figure>
          <div className="mk__note">
            <p className="m-text-5">Cherry tomatoes</p>
            <p className="m-text-4">A farm forty minutes inland</p>
            <p className="m-text-4">Risotto, salad, the sauce for the clams</p>
          </div>
        </li>
        <li className="mk__item" style={{ '--market-figure-mk-print-rotate-from': "-2deg" } as CSSProperties}>
          <figure className="mk__print">
            <img src="https://images.unsplash.com/photo-1659729935628-2a1b6d1fbe19?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bGVtb25zJTIwb3ZlcmhlYWR8ZW58MXwyfHx8MTc5MTMyMjE5NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=260&amp;q=60" alt="A bowl of lemons on a blue cloth, seen from above" width="1600" height="1600" loading="lazy" />
          </figure>
          <div className="mk__note">
            <p className="m-text-5">Lemons</p>
            <p className="m-text-4">A grove on the coast</p>
            <p className="m-text-4">The tart and every plate of shellfish</p>
          </div>
        </li>
        <li className="mk__item" style={{ '--market-figure-mk-print-rotate-from': "8deg" } as CSSProperties}>
          <figure className="mk__print">
            <img src="https://images.unsplash.com/photo-1774569036877-ab5a9cca2757?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c291cmRvdWdoJTIwYnJlYWQlMjBvdmVyaGVhZHxlbnwxfDJ8fHwxNzkxMzIyMTk3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Slices of sourdough and a spoon of jam on a plate over a checked cloth" width="1600" height="1600" loading="lazy" />
          </figure>
          <div className="mk__note">
            <p className="m-text-5">Sourdough</p>
            <p className="m-text-4">The bakery two streets away</p>
            <p className="m-text-4">On every table, with salted butter</p>
          </div>
        </li>
        <li className="mk__item" style={{ '--market-figure-mk-print-rotate-from': "-5deg" } as CSSProperties}>
          <figure className="mk__print">
            <img src="https://images.unsplash.com/photo-1672076555485-0c51b5cb32d0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bXVzc2VscyUyMG92ZXJoZWFkfGVufDF8MHx8fDE3OTEzMjIxNDV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=410&amp;q=60" alt="Fresh clams heaped on a dark rock" width="1600" height="1068" loading="lazy" />
          </figure>
          <div className="mk__note">
            <p className="m-text-5">Clams</p>
            <p className="m-text-4">Raked at low tide on the bay</p>
            <p className="m-text-4">Spaghetti alle vongole, clams on toast</p>
          </div>
        </li>
      </ul>
    </section>
  );
}
