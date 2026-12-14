'use client';
import { useState } from 'react';

export default function Newsletter() {
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    setMsg('');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.email.value }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Something went wrong.');
      form.reset();
      setMsg('You are on the list. See you Tuesday.');
    } catch (err) {
      setMsg(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <form className="nl" onSubmit={onSubmit}>
        <input name="email" type="email" required placeholder="Your email" aria-label="Email" />
        <button className="btn p" disabled={busy}>{busy ? 'Joining…' : 'Subscribe'}</button>
      </form>
      <p className="tag" aria-live="polite">{msg}</p>
    </>
  );
}
