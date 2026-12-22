import { Link } from "react-router-dom";
import { asset } from "../../data/assets";
import Glyph from "../common/Glyph";

const whatsappHref =
  "https://wa.me/966568015741?text=Hi%20*MAPS*!%20I%E2%80%99d%20like%20to%20enquire%20about%20your%20calibration%20services.%20Please%20share%20the%20details.%20Thank%20you!";

function LabGallery({ lab }) {
  const totalSlots = Math.max(1, lab.gallerySlots || 5);
  const images = Array.isArray(lab.galleryImages) && lab.galleryImages.length > 0
    ? lab.galleryImages
    : [lab.image];
  const slots = Array.from({ length: totalSlots }, (_, i) => (images[i] ? asset(images[i]) : null));

  // duplicate for seamless right-to-left loop
  const loop = [...slots, ...slots];

  return (
    <div className="lab-gallery reveal" aria-label={`${lab.name} gallery`}>
      <div className="lab-gallery-viewport">
        <div className="lab-gallery-track">
          {loop.map((src, i) => (
            <figure className={`lab-gallery-slide${src ? " has-image" : " is-placeholder"}`} key={`${lab.id}-slide-${i}`}>
              {src ? (
                <img src={src} alt={lab.name} loading="lazy" />
              ) : (
                <div className="lab-gallery-placeholder" aria-hidden="true">
                  <Glyph name="image" />
                  <span>Image coming soon</span>
                </div>
              )}
              {i % totalSlots === 0 && src ? (
                <div className="lab-hero-badge">
                  <Glyph name="shield" />
                  <span>ISO/IEC 17025:2017</span>
                </div>
              ) : null}
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function LabSection({ lab, index }) {
  const isEven = index % 2 === 0;
  const instrumentCount = lab.categories.reduce((total, cat) => total + cat.instruments.length, 0);

  return (
    <section className={`lab-section ${isEven ? "lab-section--light" : "lab-section--soft"}`} id={lab.id}>
      <div className="container">

        {/* 1. Header Row */}
        <div className="lab-header reveal">
          <div className="lab-header-left">
            <span className="lab-number">{lab.number}</span>
            <div className="lab-title-group">
              <span className="lab-eyebrow">{lab.tagline}</span>
              <h2 className="lab-title">{lab.name}</h2>
            </div>
          </div>
          <a className="lab-enquire-btn" href={whatsappHref} target="_blank" rel="noreferrer">
            Enquire Now
            <Glyph name="arrowRight" />
          </a>
        </div>

        <div className="lab-flow">
          {/* 2. Description & Trust Bar */}
          <div className="lab-overview reveal">
            <p className="lab-intro">{lab.intro}</p>
            <div className="lab-meta">
              <div className="lab-meta-item">
                <Glyph name="checkCircle" />
                <span>Accredited Laboratory</span>
              </div>
              <div className="lab-meta-item">
                <Glyph name="award" />
                <span>Traceable Results</span>
              </div>
              <div className="lab-meta-item">
                <Glyph name="clock" />
                <span>Fast Turnaround</span>
              </div>
            </div>
            <div className="lab-category-count">
              <span>{lab.categories.length}</span>&nbsp;Instrument {lab.categories.length === 1 ? "category" : "categories"} &mdash;&nbsp;<span>{instrumentCount}</span>&nbsp;instruments
            </div>
          </div>

          {/* 3. Featured Lab Image Gallery (slow right-to-left) */}
          <LabGallery lab={lab} />

          {/* 4. Instrument Category Cards Grid */}
          <div className="lab-categories">
            {lab.categories.map((cat) => (
              <div className="lab-cat-card" key={cat.heading}>
                <div className="lab-cat-header">
                  <div className="lab-cat-icon">
                    <Glyph name={cat.icon} />
                  </div>
                  <h3 className="lab-cat-title">{cat.heading}</h3>
                </div>
                <ul className="lab-instrument-list">
                  {cat.instruments.map((item) => (
                    <li key={item}>
                      <Glyph name="check" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA bar */}
        <div className="lab-cta-bar reveal">
          <div className="lab-cta-copy">
            <Glyph name="zap" />
            <span>Need calibration for <strong>{lab.name}</strong>? Contact our technical team for a tailored quotation.</span>
          </div>
          <div className="lab-cta-actions">
            <a className="btn-primary" href={whatsappHref} target="_blank" rel="noreferrer">
              WhatsApp Us <Glyph name="arrowRight" />
            </a>
            <Link className="btn-ghost lab-cta-ghost" to="/contact">
              Send Enquiry
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
