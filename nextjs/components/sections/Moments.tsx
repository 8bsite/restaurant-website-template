import type { CSSProperties } from 'react';

/** moments: photo grid of six with a Follow us link (social feed) */
export default function Moments() {
  return (
    <section id="moments" data-8b-section="moments">
      <div className="mo__head">
        <h2 className="m-text-2 mo__title" data-8b-motion="flush" style={{ '--len': "16" } as CSSProperties}>Ombrelle moments</h2>
        {" "}
        <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/" rel="noopener">Follow us</a>
      </div>
      <ul className="mo__grid" data-8b-items=":scope > li">
        <li>
          <figure className="mo__photo" data-8b-motion="cut shade" style={{ '--cut-delay': "0s" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1719573019827-d06944a0c2be?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8d2FpdGVyJTIwY2FycnlpbmclMjBwbGF0ZXN8ZW58MXwxfHx8MTc5MTMyMjE5OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=490&amp;q=60" alt="A waiter in a white jacket carries a tray of plates between terrace tables" width="1600" height="2400" loading="lazy" />
          </figure>
        </li>
        <li>
          <figure className="mo__photo" data-8b-motion="cut" style={{ '--cut-delay': "0.08s" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1625943554499-342838b9c37f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8ZnJpZW5kcyUyMHRvYXN0aW5nJTIwd2luZSUyMHJlc3RhdXJhbnR8ZW58MXwyfHx8MTc5MTMyMjE5OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=490&amp;q=60" alt="Guests sharing a skillet, a grilled steak and red wine at a table" width="1600" height="1600" loading="lazy" />
          </figure>
        </li>
        <li>
          <figure className="mo__photo" data-8b-motion="cut" style={{ '--cut-delay': "0.16s" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1725541592916-83dc6c458b53?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c3ByaXR6JTIwY29ja3RhaWwlMjBzaGFkb3d8ZW58MXwxfHx8MTc5MTMyMjEyOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=490&amp;q=60" alt="An orange spritz glowing in late sunlight" width="1600" height="2473" loading="lazy" />
          </figure>
        </li>
        <li>
          <figure className="mo__photo" data-8b-motion="cut" style={{ '--cut-delay': "0s" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1715249792880-51e8984907a6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZnJpZW5kcyUyMHRvYXN0aW5nJTIwd2luZSUyMHJlc3RhdXJhbnR8ZW58MXwyfHx8MTc5MTMyMjE5OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=490&amp;q=60" alt="Black and white: a hand lifting a glass of white wine over a plate" width="1600" height="1600" loading="lazy" />
          </figure>
        </li>
        <li>
          <figure className="mo__photo" data-8b-motion="cut shade" style={{ '--cut-delay': "0.08s" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1731475761027-0b6b33b74547?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8ZnJpZW5kcyUyMHRvYXN0aW5nJTIwd2luZSUyMHJlc3RhdXJhbnR8ZW58MXwyfHx8MTc5MTMyMjE5OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=490&amp;q=60" alt="Friends laughing around a crowded table" width="1600" height="1627" loading="lazy" />
          </figure>
        </li>
        <li>
          <figure className="mo__photo" data-8b-motion="cut" style={{ '--cut-delay': "0.16s" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1711536644694-66ae63f62f75?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZnJpZW5kcyUyMHRvYXN0aW5nJTIwd2luZSUyMHJlc3RhdXJhbnR8ZW58MXwyfHx8MTc5MTMyMjE5OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=490&amp;q=60" alt="Two glasses of red wine raised in a toast beside a candle" width="1600" height="1600" loading="lazy" />
          </figure>
        </li>
      </ul>
    </section>
  );
}
