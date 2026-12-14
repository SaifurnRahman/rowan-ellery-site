'use client';
import { useState } from 'react';

export default function BookingForm() {
  const [state, setState] = useState('idle'); // idle | sending | done
  const [error, setError] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    setState('sending');
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Something went wrong.');
      setState('done');
    } catch (err) {
      setError(err.message);
      setState('idle');
    }
  }

  if (state === 'done') {
    return (
      <div id="done" role="status" style={{ display: 'block' }}>
        <h3>Thanks, inquiry received.</h3>
        <p className="lead" style={{ margin: 0 }}>
          Rowan&apos;s team replies within one business day.
        </p>
      </div>
    );
  }

  return (
    <form id="bf" onSubmit={onSubmit}>
      <label>Name<input name="name" required autoComplete="name" /></label>
      <label>Organization<input name="organization" required autoComplete="organization" /></label>
      <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      <label>Event date<input name="event_date" type="date" required /></label>
      <label>City or virtual<input name="location" required /></label>
      <label>Audience size
        <select name="audience">
          <option>Under 100</option><option>100–300</option><option>300–1,000</option><option>1,000+</option>
        </select>
      </label>
      <label>Format
        <select name="format">
          <option>Main-stage talk (45–60 min)</option><option>Half-day workshop</option><option>Virtual talk</option>
        </select>
      </label>
      <label>Budget range
        <select name="budget">
          <option>Under $10k</option><option>$10k–$20k</option><option>$20k–$35k</option><option>$35k+</option>
        </select>
      </label>
      <label className="f">Message
        <textarea name="message" rows={4} placeholder="Theme, audience, what you want them to walk away with" />
      </label>
      <div className="f">
        <button className="btn p" disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending…' : 'Send inquiry'}
        </button>
        {error && <p className="tag err" role="alert">{error}</p>}
      </div>
    </form>
  );
}
