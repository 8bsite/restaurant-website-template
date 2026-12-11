/** terrace: seating areas with seat counts beside a drawn plan of the house, wide photo of the square (animation: scene:terrace) */
export default function Terrace() {
  return (
    <section id="terrace" data-8b-section="terrace">
      <div className="te__grid">
        <div className="te__text">
          <h2 className="m-text-2 te__title">
            <span className="line">Under the</span>
            <span className="line">parasols</span>
          </h2>
          <p className="m-text">Twelve parasols on the square, a room of sixty behind the glass and a counter for those who eat alone. The back room seats twenty for birthdays, long lunches and the occasional wedding.</p>
          <ul className="te__areas" data-8b-items=":scope > li">
            <li className="te__area">
              <span className="te__key te__key--parasol" aria-hidden="true" />
              <p className="m-text-5">The terrace</p>
              <p className="m-text-4">48 seats under twelve parasols, April to October</p>
            </li>
            <li className="te__area">
              <span className="te__key te__key--room" aria-hidden="true" />
              <p className="m-text-5">The room</p>
              <p className="m-text-4">60 seats behind the glass, all year</p>
            </li>
            <li className="te__area">
              <span className="te__key te__key--counter" aria-hidden="true" />
              <p className="m-text-5">The counter</p>
              <p className="m-text-4">14 stools facing the kitchen, no booking</p>
            </li>
            <li className="te__area">
              <span className="te__key te__key--back" aria-hidden="true" />
              <p className="m-text-5">The back room</p>
              <p className="m-text-4">Up to 20 guests, private lunches and dinners</p>
            </li>
          </ul>
          {" "}
          <a className="m-link" href="#contact">Ask about the back room</a>
        </div>
        <div className="te__plan" aria-hidden="true">
          <div className="te__square" data-8b-items=":scope > .te__parasol">
            <span className="te__parasol" />
            <span className="te__parasol" />
            <span className="te__parasol" />
            <span className="te__parasol" />
            {" "}
            <span className="te__parasol" />
            <span className="te__parasol" />
            <span className="te__parasol" />
            <span className="te__parasol" />
            {" "}
            <span className="te__parasol" />
            <span className="te__parasol" />
            <span className="te__parasol" />
            <span className="te__parasol" />
          </div>
          <div className="te__house">
            <div className="te__room">
              <span className="te__counter" />
            </div>
            <div className="te__back" />
          </div>
        </div>
      </div>
      <figure className="te__band">
        <img src="https://images.unsplash.com/photo-1763494629170-69efbc5fe01f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2FmZSUyMHRlcnJhY2UlMjB1bWJyZWxsYXMlMjBzcXVhcmV8ZW58MXwwfHx8MTc5MTMyMjE3Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1280&amp;q=60" alt="A town square lined with tall painted houses and a row of white café parasols" width="1600" height="647" loading="lazy" />
      </figure>
    </section>
  );
}
