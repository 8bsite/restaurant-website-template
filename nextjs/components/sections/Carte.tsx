import type { CSSProperties } from 'react';

/** carte: the menu: courses with dishes, short descriptions and prices, sticky course index and one photo */
export default function Carte() {
  return (
    <section id="carte" data-8b-section="carte">
      <div className="ca__head">
        <h2 className="m-text-2 ca__title" data-8b-motion="flush" style={{ '--len': "18" } as CSSProperties}>The brasserie card</h2>
        <p className="m-text-4 ca__note">Served 12:00–15:00 and 19:30–23:00. Prices in euros, service included. Ask us about allergens; the kitchen can change most plates.</p>
      </div>
      <div className="ca__body">
        <div className="ca__aside">
          <nav className="ca__index" aria-label="Courses">
            <a className="m-link-2" href="#carte-shellfish">Shellfish</a>
            {" "}
            <a className="m-link-2" href="#carte-pass">From the pass</a>
            {" "}
            <a className="m-link-2" href="#carte-fish">The fish</a>
            {" "}
            <a className="m-link-2" href="#carte-sweet">Sweet</a>
          </nav>
          <figure className="ca__photo" data-8b-motion="cut" style={{ '--cut-delay': "0s" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1693820206774-d4a769355142?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cGFzdGElMjBwbGF0ZSUyMG92ZXJoZWFkJTIwd2hpdGUlMjB0YWJsZXxlbnwxfDB8fHwxNzkxMzIyMTI4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=620&amp;q=60" alt="A plate of spaghetti with herbs on a white plate, seen from above" width="1600" height="1280" loading="lazy" />
          </figure>
        </div>
        <div className="ca__courses" data-8b-items=":scope > .ca__course">
          <div className="ca__course" id="carte-shellfish">
            <h3 className="m-text-3">Shellfish</h3>
            <ul className="ca__list" data-8b-items=":scope > li">
              <li className="ca__item">
                <p className="m-text-5">Oysters No. 3, by six</p>
                <p className="m-text-4">Lemon, shallot vinegar, rye bread</p>
                <p className="m-text-5 ca__price">
                  <data value="18">18</data>
                </p>
              </li>
              <li className="ca__item">
                <p className="m-text-5">Mussels marinière</p>
                <p className="m-text-4">White wine, parsley, a cone of fries</p>
                <p className="m-text-5 ca__price">
                  <data value="19">19</data>
                </p>
              </li>
              <li className="ca__item">
                <p className="m-text-5">Clams on toast</p>
                <p className="m-text-4">Garlic butter, chilli, sourdough</p>
                <p className="m-text-5 ca__price">
                  <data value="14">14</data>
                </p>
              </li>
            </ul>
          </div>
          <div className="ca__course" id="carte-pass">
            <h3 className="m-text-3">From the pass</h3>
            <ul className="ca__list" data-8b-items=":scope > li">
              <li className="ca__item">
                <p className="m-text-5">Spaghetti alle vongole</p>
                <p className="m-text-4">Clams, white wine, parsley, a little heat</p>
                <p className="m-text-5 ca__price">
                  <data value="22">22</data>
                </p>
              </li>
              <li className="ca__item">
                <p className="m-text-5">Tagliatelle with crab</p>
                <p className="m-text-4">Lemon, brown butter, chives</p>
                <p className="m-text-5 ca__price">
                  <data value="24">24</data>
                </p>
              </li>
              <li className="ca__item">
                <p className="m-text-5">Tomato risotto</p>
                <p className="m-text-4">Cherry tomatoes, burrata, basil oil</p>
                <p className="m-text-5 ca__price">
                  <data value="19">19</data>
                </p>
              </li>
            </ul>
          </div>
          <div className="ca__course" id="carte-fish">
            <h3 className="m-text-3">The fish</h3>
            <ul className="ca__list" data-8b-items=":scope > li">
              <li className="ca__item">
                <p className="m-text-5">Bream of the day</p>
                <p className="m-text-4">Grilled whole, fennel, olive oil</p>
                <p className="m-text-5 ca__price">
                  <data value="29">29</data>
                </p>
              </li>
              <li className="ca__item">
                <p className="m-text-5">Sole meunière</p>
                <p className="m-text-4">Brown butter, capers, boiled potatoes</p>
                <p className="m-text-5 ca__price">
                  <data value="36">36</data>
                </p>
              </li>
              <li className="ca__item">
                <p className="m-text-5">Octopus a la plancha</p>
                <p className="m-text-4">Saffron aioli, crushed potatoes</p>
                <p className="m-text-5 ca__price">
                  <data value="27">27</data>
                </p>
              </li>
            </ul>
          </div>
          <div className="ca__course" id="carte-sweet">
            <h3 className="m-text-3">Sweet</h3>
            <ul className="ca__list" data-8b-items=":scope > li">
              <li className="ca__item">
                <p className="m-text-5">Lemon tart</p>
                <p className="m-text-4">Crème fraîche</p>
                <p className="m-text-5 ca__price">
                  <data value="9">9</data>
                </p>
              </li>
              <li className="ca__item">
                <p className="m-text-5">Chocolate pot</p>
                <p className="m-text-4">Sea salt, whipped cream</p>
                <p className="m-text-5 ca__price">
                  <data value="8">8</data>
                </p>
              </li>
              <li className="ca__item">
                <p className="m-text-5">Affogato</p>
                <p className="m-text-4">Vanilla ice cream, a shot of espresso</p>
                <p className="m-text-5 ca__price">
                  <data value="7">7</data>
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
