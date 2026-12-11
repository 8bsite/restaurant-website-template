'use client';

import { useState, type FormEvent, type ReactNode } from 'react';

/**
 * The booking form. It only checks the fields and shows the thank-you line: nothing is sent anywhere yet.
 * To receive requests, post the form data to your endpoint inside submit(), or remove the form.
 */
export default function ContactForm({ children }: { children: ReactNode }) {
  const [done, setDone] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    setDone(true);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="ct__form" action="#" method="post" noValidate onSubmit={submit}>
      {children}
      <p className="m-text ct__done" role="status" hidden={!done}>Thank you. Your request is with us, and we will confirm your table within the hour.</p>
    </form>
  );
}
