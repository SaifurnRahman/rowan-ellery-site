import BookingForm from '@/components/BookingForm';
import Newsletter from '@/components/Newsletter';
import MediaKit from '@/components/MediaKit';

const TALKS = [
  {
    title: 'The Ten-Second Call',
    text: 'How to decide fast with incomplete information, without freezing or guessing.',
    take: 'A simple three-step call framework (see, decide, commit) teams use the next morning.',
  },
  {
    title: 'Hold the Line',
    text: 'How to lead a team through change and uncertainty without losing its trust.',
    take: 'How to say "here is what we know, and what we don’t" so people keep moving.',
  },
  {
    title: 'After the Fire',
    text: 'Resilience and recovery after a hard quarter, a failed launch or a crisis.',
    take: 'A team debrief ritual that builds trust instead of blame.',
  },
];

const WHY = [
  ['Real stories, not borrowed quotes.', 'Twelve years on fire crews across the American West.'],
  ['Built for your room.', 'Main-stage talk, half-day workshop or virtual, shaped to your audience.'],
  ['Easy to work with.', 'On time, on brief, with AV needs sent two weeks ahead.'],
];

const TESTIMONIALS = [
  'Testimonial from an event organizer goes here.',
  'Testimonial from an HR or L&D lead goes here.',
  'Testimonial from a speaker bureau goes here.',
];

function Monogram() {
  return (
    <svg className="mono" viewBox="0 0 40 40" aria-hidden="true">
      <rect x="1" y="1" width="38" height="38" rx="2" fill="none" stroke="#b9c8a6" strokeWidth="1.5" />
      <path d="M5 30 L13 23 L18 27 L26 18 L35 30" fill="none" stroke="#b9c8a6" strokeWidth="1.5" />
      <text x="20" y="17" textAnchor="middle" fontWeight="600" fontSize="13" fill="#eee8df" letterSpacing="1">RE</text>
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <nav>
        <div className="w">
          <a className="logo" href="#top"><Monogram />ROWAN ELLERY</a>
          <ul>
            <li><a href="#topics">Talks</a></li>
            <li><a href="#reel">Reel</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#media">Media kit</a></li>
          </ul>
          <a className="btn p" href="#book">Check availability</a>
        </div>
      </nav>

      <header className="hero" id="top">
        <img src="/img/stage.webp" alt="Rowan Ellery speaking on a conference stage" fetchPriority="high" />
        <div className="w">
          <h1>Calm decisions in chaotic rooms.</h1>
          <p>Former wildland fire crew lead Rowan Ellery helps leaders make clear calls under pressure, and gets their teams to follow.</p>
          <div className="row">
            <a className="btn p" href="#book">Check availability</a>
            <a className="btn" href="#reel">Watch the reel</a>
          </div>
        </div>
      </header>

      <section className="logos" aria-label="Trusted by">
        <div className="w">
          <span className="tag">Trusted by</span>
          {/* Demo wordmarks for the concept. Swap for real client logos (SVG in /public/logos). */}
          {[['l1', 'NORVALE'], ['l2', 'Kestrin'], ['l3', 'arden&holt'], ['l4', 'PINEMARK'], ['l5', 'VELTRA']].map(([c, t]) => (
            <span key={t} className={`l ${c}`}>{t}</span>
          ))}
        </div>
      </section>

      <section className="sec" id="reel">
        <div className="w">
          <div className="split">
            <h2>See how a room changes in sixty seconds.</h2>
            <p className="lead">Rowan doesn&apos;t do hype. He tells true stories from the fireground, then turns them into one decision tool your team uses the next morning.</p>
          </div>
          {/* Replace with <video src="/media/reel.mp4" controls poster="/img/audience.webp" /> when the reel is ready */}
          <div className="reel">
            <img src="/img/audience.webp" alt="Rowan on stage facing a full auditorium" loading="lazy" />
            <div className="play"><b aria-hidden="true" /><span>Speaker reel · 0:60</span></div>
          </div>
        </div>
      </section>

      <section className="sec" id="topics">
        <div className="w">
          <div className="split">
            <h2>Signature talks</h2>
            <p className="lead">Every talk is tailored to your industry after a 20-minute prep call with your team.</p>
          </div>
          <div className="topics">
            {TALKS.map((t, i) => (
              <article key={t.title}>
                <span className="n">Talk {i + 1}</span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
                <div className="take"><b>Takeaway:</b> {t.take}</div>
                <div className="fmt">Main stage · Workshop · Virtual</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec why">
        <div className="w g">
          <img src="/img/workshop.webp" alt="Rowan leading a small leadership workshop" loading="lazy" />
          <div>
            <h2>Why planners book Rowan</h2>
            <ul>
              {WHY.map(([b, t]) => <li key={b}><span><b>{b}</b> {t}</span></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="w">
          <h2>What organizers say</h2>
          <p className="tag" style={{ margin: '0 0 28px' }}>Placeholders: this concept shows where real client testimonials go.</p>
          <div className="tst">
            {TESTIMONIALS.map((q) => (
              <div key={q}><q>{q}</q><span className="tag">Name, role, organization</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec about" id="about">
        <div className="w g">
          <div className="ph">
            <img src="/img/outdoor.webp" alt="Rowan on a mountain trail at golden hour" loading="lazy" />
            <img src="/img/headshot.webp" alt="Portrait of Rowan Ellery" loading="lazy" />
            <img src="/img/podcast.webp" alt="Rowan speaking on a podcast" loading="lazy" />
          </div>
          <div>
            <h2>About Rowan</h2>
            <p>Rowan Ellery spent 12 years on wildland fire crews across the American West, the last five as a crew lead. When the wind turned, his job was to make the call in seconds and keep twenty people moving as one.</p>
            <p className="lead">Today he speaks to leaders and teams about making clear decisions under pressure. He lives in Denver, Colorado, with his family, and is the author of <i>The Ten-Second Call</i>.</p>
            <div className="facts">
              <div><b>12</b><span>years on fire crews</span></div>
              <div><b>3</b><span>signature talks</span></div>
              <div><b>1</b><span>book</span></div>
            </div>
            <div className="row" style={{ marginTop: 20 }}><a className="btn" href="#media">Download bios</a></div>
          </div>
        </div>
      </section>

      <section className="sec" id="media">
        <div className="w">
          <div className="split">
            <h2>Media kit</h2>
            <p className="lead">Everything an event team needs to promote and introduce Rowan, in one place.</p>
          </div>
          <MediaKit />
        </div>
      </section>

      <section className="sec bookx">
        <div className="w g">
          <img src="/img/book.webp" alt="The Ten-Second Call book by Rowan Ellery" loading="lazy" />
          <div>
            <h2>The Ten-Second Call</h2>
            <p className="lead">A short, practical book on seeing clearly, deciding fast and committing your team when the information is never complete.</p>
            <p style={{ margin: '24px 0 0' }}><b>One calm idea for hard weeks, every Tuesday.</b></p>
            <Newsletter />
          </div>
        </div>
      </section>

      <section className="sec" id="book">
        <div className="w bk">
          <div>
            <h2>Check availability</h2>
            <p className="lead">Tell us about your event. Rowan&apos;s team replies within one business day with availability and a fee range.</p>
            <ol className="steps">
              <li>Send the form with your date and audience.</li>
              <li>Book a 15-minute call to shape the talk.</li>
              <li>Rowan tailors the talk to your room.</li>
            </ol>
          </div>
          <BookingForm />
        </div>
      </section>

      <footer>
        <div className="w">
          <a className="logo" href="#top">ROWAN ELLERY</a>
          <span>Denver, Colorado · booking@rowanellery.example</span>
          <span>Concept project by <a href="https://saifurhub.com">SaifurHub</a></span>
        </div>
      </footer>
    </>
  );
}
