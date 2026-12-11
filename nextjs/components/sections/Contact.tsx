import type { CSSProperties } from 'react';
import ContactForm from '@/components/ui/ContactForm';

/** contact: booking form and the restaurant's details (address, hours, phone, email) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="ct__grid">
        <div className="ct__side">
          <h2 className="m-text-2 ct__title" data-8b-motion="flush" style={{ '--len': "12" } as CSSProperties}>Book a table</h2>
          <p className="m-text">Tables for up to eight can be booked here; for the back room, write to us. The counter and half the terrace are kept for walk-ins.</p>
          <dl className="ct__info">
            <dt className="m-text-3">Address</dt>
            <dd className="m-text">14 Linden Square</dd>
            <dt className="m-text-3">Open</dt>
            <dd className="m-text">Daily, 12:00–00:00</dd>
            <dt className="m-text-3">Kitchen</dt>
            <dd className="m-text">12:00–15:00 and 19:30–23:00</dd>
            <dt className="m-text-3">Phone</dt>
            <dd className="m-text">
              <a data-8b-placeholder="phone" href="tel:+442000000000">+44 20 0000 0000</a>
            </dd>
            <dt className="m-text-3">Email</dt>
            <dd className="m-text">
              <a data-8b-placeholder="email" href="mailto:table@ombrelle.example">table@ombrelle.example</a>
            </dd>
          </dl>
        </div>
        <ContactForm>
          <label className="m-field ct__wide">
            <span className="m-field__label">Name</span>
            <input className="m-field__control" name="name" type="text" autoComplete="name" required />
          </label>
          {" "}
          <label className="m-field ct__wide">
            <span className="m-field__label">Phone or email</span>
            <input className="m-field__control" name="contact" type="text" autoComplete="email" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Date</span>
            <input className="m-field__control" name="date" type="date" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Time</span>
            <select className="m-field__control" name="time" defaultValue="20:00">
              <option>12:00</option>
              <option>12:30</option>
              <option>13:00</option>
              <option>13:30</option>
              <option>14:00</option>
              <option>17:00</option>
              <option>18:00</option>
              <option>19:30</option>
              <option>20:00</option>
              <option>20:30</option>
              <option>21:00</option>
              <option>21:30</option>
              <option>22:00</option>
            </select>
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Guests</span>
            <select className="m-field__control" name="guests" defaultValue="2">
              <option>1</option>
              <option>2</option>
              <option>3</option>
              <option>4</option>
              <option>5</option>
              <option>6</option>
              <option>7</option>
              <option>8</option>
            </select>
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Where</span>
            <select className="m-field__control" name="area">
              <option>Terrace, if the weather holds</option>
              <option>The room</option>
              <option>No preference</option>
            </select>
          </label>
          {" "}
          <label className="m-field ct__wide">
            <span className="m-field__label">Anything we should know</span>
            <textarea className="m-field__control" name="note" rows={3} />
          </label>
          {" "}
          <div className="ct__send ct__wide">
            <button className="m-btn" type="submit">
              <span className="m-btn__label">Request a table</span>
            </button>
            {" "}
            <p className="m-text-4 ct__hint">We confirm every booking by phone or email within the hour.</p>
          </div>
        </ContactForm>
      </div>
    </section>
  );
}
