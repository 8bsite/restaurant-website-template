/** reviews: three guest quotes set large, alternating sides (animation: scene:reviews) */
export default function Reviews() {
  return (
    <section id="reviews" data-8b-section="reviews">
      <h2 className="m-text-3 rv__title">Said at the table</h2>
      <ul className="rv__list" data-8b-items=":scope > li">
        <li className="rv__item">
          <figure>
            <blockquote>
              <p className="m-text-6">“We came for oysters at one and left after the second negroni. Nobody hurried us once.”</p>
            </blockquote>
            <figcaption className="m-text-3">Marta — a regular since the first summer</figcaption>
          </figure>
        </li>
        <li className="rv__item">
          <figure>
            <blockquote>
              <p className="m-text-6">“The bream was perfect, the coffee better, and the shade moves exactly where you need it.”</p>
            </blockquote>
            <figcaption className="m-text-3">Jonas — Sunday lunch for four</figcaption>
          </figure>
        </li>
        <li className="rv__item">
          <figure>
            <blockquote>
              <p className="m-text-6">“The kind of place where the waiter remembers you like the table by the plane tree.”</p>
            </blockquote>
            <figcaption className="m-text-3">Clara — lives two streets away</figcaption>
          </figure>
        </li>
      </ul>
    </section>
  );
}
