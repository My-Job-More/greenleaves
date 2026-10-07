"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";

const services = ["Landscapes", 
                  "Sprinkler Systems", 
                  "Drainage", 
                  "Fertilizing & Sod", 
                  "Planting", 
                  "Tree Trimming & Maintenance", 
                  "Pavers & Fencing Installation", 
                  "Clean-Ups", 
                  "Junk Removal"];

const reasons = [
  ["Same crew, every visit", "You’ll always know who’s showing up."],
  ["Honest pricing", "No pressure, no surprise add-ons."],
  ["Built for this climate", "Plantings suited to local conditions."],
  ["Family run", "Hands-on ownership on every job."],
];

const projects = [
  { src: "/images/hedge-maintenance.jpeg", title: "Hedge maintenance", alt: "Dense green hedges lining a lawn and garden border" },
  { src: "/images/paver-walkway.jpeg", title: "Paver walkway", alt: "Textured gray pavers beside a concrete side-yard walkway" },
  { src: "/images/fence-installation.jpeg", title: "Fence installation in progress", alt: "Horizontal wood fence with landscaping materials and agave plants nearby" },
  { src: "/images/fence-detail.jpeg", title: "A closer look at the fence", alt: "Close-up of horizontal wood fencing during installation" },
];

function Brand() {
  return <a className="brand" href="#top" aria-label="Green Leaves home">
      <Image src="/leaf.svg" alt="" width={38} height={38} />
      <span>
        <strong>Green Leaves</strong>
        <small>Landscaping Maintenance</small>
      </span>
    </a>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [draftOpened, setDraftOpened] = useState(false);

  function requestEstimate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `Hi Green Leaves, I’d like a free estimate.\n\nName: ${data.get("firstName")} ${data.get("lastName")}\nCity: ${data.get("city")}\nPhone: ${data.get("phone")}\nEmail: ${data.get("email")}\nService: ${data.get("service")}`;
    window.location.href = `mailto:greenleaves430@gmail.com?subject=${encodeURIComponent("Free estimate request")}&body=${encodeURIComponent(body)}`;
    setDraftOpened(true);
  }

  return <>
    <header id="top" className="site-header">
      <div className="container header-inner">
        <Brand />
        <button className="menu-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}>
          <Image src={menuOpen ? "/close.svg" : "/menu.svg"} alt="" width={24} height={24} />
        </button>
        <nav id="main-nav" className={menuOpen ? "navigation open" : "navigation"} aria-label="Main navigation">{[["#services", "Services"], 
                                                                                                                  ["#work", "Our work"], 
                                                                                                                  ["#about", "Why us?"], 
                                                                                                                  ["#estimate", "Get an estimate"]].map(([href, label]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
      </div>
    </header>
    <main>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">North County San Diego</span>
            <h1>A yard your neighbors slow down for.</h1>
            <p>Serving North County San Diego with landscaping and maintenance you can count on. Free estimates, always.</p>
            <a className="button hero-button" href="#estimate">Let’s talk about your yard <span aria-hidden="true">↗</span></a>
          </div>
          <div id="services" className="services-section">
            <h2>What we do</h2>
            <p>One crew for everything your property needs, from a first clean-up to full landscape installs.</p>
            <ul className="service-list">
              {services.map(service => <li key={service}><span aria-hidden="true">•</span>{service}</li>)}
              <li className="free-estimates"><span aria-hidden="true">•</span><a href="#estimate">Free Estimates <span aria-hidden="true">↗</span></a></li>
            </ul>
          </div>
        </div>
      </section>
      <section id="work" className="container work-section">
        <div className="section-heading">
          <span className="eyebrow">Recent work</span>
          <h2>A little inspiration for your outdoors.</h2>
        </div>
        <div className="gallery">{projects.map(({ src, title, alt }, index) => <figure className="work-card" key={src}>
          <a className="gallery-photo" href={src} target="_blank" rel="noopener noreferrer" aria-label={`View full photo: ${title}`}>
            <Image src={src} alt={alt} fill sizes="(max-width: 520px) calc(100vw - 40px), (max-width: 800px) 46vw, (max-width: 1200px) 30vw, 360px" />
          </a>
          <figcaption className="work-caption"><span>{title}</span><span aria-hidden="true">0{index + 1} ↗</span>
          </figcaption></figure>)}</div></section>
      <section className="dark-section">
        <div id="about" className="container section why-section"><span className="eyebrow">Good people. Beautiful yards.</span>
          <h2>Why us?</h2>
          <div className="reason-grid">{reasons.map(([title, description]) => <article className="reason" key={title}>
            <h3>{title}</h3><p>{description}</p></article>)}
          </div>
        </div>
        <div className="container estimate-wrap">
          <section id="estimate" className="estimate-panel">
            <div className="estimate-intro"><span className="eyebrow">Let’s get growing</span>
              <h2>Get a free estimate!</h2>
              <p>Fill out this form, or give us a call.</p>
              <a className="estimate-phone" href="tel:+17603855211">760-385-5211 <span aria-hidden="true">↗</span></a>
            </div>
            <form onSubmit={requestEstimate}>
              <div className="form-grid">{[["firstName", "First name", "given-name", "text"], 
                                            ["lastName", "Last name", "family-name", "text"], 
                                            ["city", "City", "address-level2", "text"], 
                                            ["phone", "Phone", "tel", "tel"], 
                                            ["email", "Email", "email", "email"]].map(([name, label, autoComplete, type]) => <label className={name === "email" ? "wide" : ""} key={name}>{label}<input name={name} type={type} autoComplete={autoComplete} required /></label>)}
                  <label className="wide">Service needed<select name="service" defaultValue="Landscape design">{["Landscape design", ...services, "Recurring maintenance", "Other"].map(service => <option key={service}>{service}</option>)}</select></label>
              </div>
              <div className="form-actions">
                <button className="button" type="submit">Request estimate <span aria-hidden="true">↗</span></button>
                <span>or call <a href="tel:+17603855211">760-385-5211</a></span>
              </div>
              <p className="form-note" role="status">{draftOpened ? "Your email draft is ready. Send it in your email app to request your estimate." : "Opens your email app with your estimate request."}</p>
            </form>
          </section>
        </div>
      </section>
    </main>
    <footer className="container footer">
      <div><Brand />
        <p>Local care for the place you call home.</p>
      </div>
      <address>
        <strong>José Domingo</strong>
        <a href="tel:+17603855211">760-385-5211</a>
        <a href="mailto:greenleaves430@gmail.com">greenleaves430@gmail.com</a>
      </address>
      <a className="back-top" href="#top">Back to top ↑</a>
    </footer>
    <div className="mobile-actions">
      <a href="tel:+17603855211">Call now</a>
      <a href="#estimate">Get estimate</a>
    </div>
  </>;
}
