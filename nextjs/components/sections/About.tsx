/** about: olive full-width block: three-line justified heading and a short story (animation: scene:about) */
export default function About() {
  return (
    <section id="about" data-8b-section="about">
      <div className="ab__field" aria-hidden="true" />
      <div className="ab__inner">
        <h2 className="m-text-2 ab__title">
          <span className="line">Lunch that</span>
          <span className="line">runs into</span>
          <span className="line">the evening</span>
        </h2>
        <div className="ab__copy">
          <p className="m-text">Ombrelle began as six tables and two parasols on Linden Square. The parasols are bigger now and the kitchen is open to the room, but the habit stayed: people come for lunch, order another coffee and are still here when the lamps go on.</p>
          {" "}
          <a className="m-link" href="#terrace">About the house</a>
        </div>
      </div>
    </section>
  );
}
