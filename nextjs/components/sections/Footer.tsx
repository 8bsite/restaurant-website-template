import type { CSSProperties } from 'react';

/** footer: night footer: four link columns, width-filling wordmark, copyright and the Design: 8B credit (animation: scene:footer) */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft__cols">
        <div className="ft__col">
          <p className="m-text-3">Find us</p>
          <p className="m-text-4">14 Linden Square</p>
          <p className="m-text-4">Open daily, 12:00–00:00</p>
        </div>
        <div className="ft__col">
          <p className="m-text-3">Talk to us</p>
          <a data-8b-placeholder="phone" className="m-link-2" href="tel:+442000000000">+44 20 0000 0000</a>
          <a data-8b-placeholder="email" className="m-link-2" href="mailto:table@ombrelle.example">Email</a>
        </div>
        <div className="ft__col">
          <p className="m-text-3">The house</p>
          <a className="m-link-2" href="#carte">Menu</a>
          <a className="m-link-2" href="#day">Noon to midnight</a>
          <a className="m-link-2" href="#terrace">Terrace</a>
        </div>
        <div className="ft__col">
          <p className="m-text-3">Elsewhere</p>
          <a data-8b-placeholder="social" className="m-link-2" href="https://www.instagram.com/" rel="noopener">Instagram</a>
          <a className="m-link-2" href="#contact">Book a table</a>
        </div>
      </div>
      <p className="m-text-2 ft__mark" style={{ '--len': "8" } as CSSProperties}>Ombrelle</p>
      <div className="ft__legal m-text-4">
        <p>© 2026 Ombrelle Brasserie &amp; Bar · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <p>Last orders at the bar 23:45</p>
      </div>
    </footer>
  );
}
