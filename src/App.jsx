import { useState } from 'react'
import { ChatProvider, ChatBubble } from "@octovoz/chat-react";


const SERVICES = [
  {
    id: 'sites',
    label: 'Websites',
    title: 'Fast sites that load in under two seconds',
    text: 'Single-page sites and small multi-page sites built in React, checked on a mid-range phone before they ship.',
    points: ['Layout and copy planning', 'Responsive build for phone and desktop', 'Contact form and basic analytics', 'Handover with a short edit guide'],
  },
  {
    id: 'brand',
    label: 'Branding',
    title: 'A logo and palette you can actually use',
    text: 'A compact identity kit: wordmark, two typefaces, a colour palette and a one-page usage sheet.',
    points: ['Wordmark and simple symbol', 'Colour palette with light and dark variants', 'Type pairing and sizes', 'Files for web and print'],
  },
  {
    id: 'care',
    label: 'Care plan',
    title: 'Someone to call after launch',
    text: 'Monthly updates, small content changes and a yearly review of speed, links and security basics.',
    points: ['Up to three content edits a month', 'Domain and hosting renewals tracked', 'Broken link and uptime checks', 'Reply within one working day'],
  },
]

function Header() {
  return (
    <header className="top">
      <div className="wrap">
        <a className="brand" href="#top">
          <i></i>Harbor Light Studio
        </a>
        <nav>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <div className="hero" id="top">
      <div>
        <h1>
          Small websites, built <em>carefully</em>.
        </h1>
        <p className="lead">
          We design and build one-page sites for shops, makers and local services. You get a page that is quick, clear and easy to update.
        </p>
        <a className="btn" href="#contact">
          Start a project
        </a>
      </div>
      <dl className="facts">
        {[
          ['Typical build', '2 weeks'],
          ['Page weight', 'under 300 KB'],
          ['Works from', '320 px wide'],
          ['Updates', 'included, year one'],
        ].map((r) => (
          <div key={r[0]}>
            <dt>{r[0]}</dt>
            <dd>{r[1]}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function Services() {
  const [active, setActive] = useState(SERVICES[0].id)
  const item = SERVICES.find((x) => x.id === active) || SERVICES[0]

  return (
    <section id="services">
      <h2>What we do</h2>
      <p className="sub">Pick a service to see what is included.</p>
      <div className="tabs" role="tablist">
        {SERVICES.map((x) => (
          <button
            key={x.id}
            role="tab"
            className="tab"
            aria-selected={x.id === active}
            onClick={() => setActive(x.id)}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div className="panel" role="tabpanel">
        <div>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </div>
        <ul>
          {item.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Contact() {
  const [f, setF] = useState({ name: '', email: '', message: '' })
  const [done, setDone] = useState(false)

  function on(k) {
    return (e) => {
      setF((prev) => ({ ...prev, [k]: e.target.value }))
    }
  }

  return (
    <section id="contact">
      <h2>Tell us about your page</h2>
      <p className="sub">Two or three sentences is enough to start.</p>
      {done ? (
        <div className="note" role="status">
          Thanks, {f.name || 'friend'}. This form is a layout sample and does not send anything yet. Connect it to your email or form service when the site goes live.
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            setDone(true)
          }}
        >
          <label htmlFor="f-name">
            Name
            <input id="f-name" required value={f.name} onChange={on('name')} autoComplete="name" />
          </label>
          <label htmlFor="f-email">
            Email
            <input id="f-email" type="email" required value={f.email} onChange={on('email')} autoComplete="email" />
          </label>
          <label htmlFor="f-msg">
            What do you need?
            <textarea id="f-msg" required value={f.message} onChange={on('message')} />
          </label>
          <div>
            <button className="btn" type="submit">
              Send message
            </button>
          </div>
        </form>
      )}
    </section>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main className="wrap">
        <Hero />
        {/* <Services />
        <Contact /> */}
       
{/* <ChatProvider host="https://cpbxapi.agbisp.net" site="WaWdGTxnHQjiHKZXw9HF1yka">
  <ChatBubble />
</ChatProvider> */}
      </main>
      <footer className="wrap">Harbor Light Studio. Sample content: replace the text, name and services with your own.</footer>
    </>
  )
}
