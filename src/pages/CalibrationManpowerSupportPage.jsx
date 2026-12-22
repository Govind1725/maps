import { Link } from "react-router-dom";
import PageHero from "../components/common/PageHero";
import SectionHeading from "../components/common/SectionHeading";
import Glyph from "../components/common/Glyph";
import CtaBand from "../components/home/CtaBand";
import {
  ArrowRightIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  WhatsAppIcon,
} from "../components/common/Icons";
import { asset } from "../data/assets";
import { coreServiceOrder } from "../data/coreServiceDetails";
import {
  manpowerPersonnelCategories,
  manpowerProcess,
  manpowerWhatsappMessage,
  manpowerWhyMaps,
} from "../data/calibrationManpowerSupport";

const whatsappHref = `https://wa.me/919585671997?text=${encodeURIComponent(
  manpowerWhatsappMessage
)}`;

export default function CalibrationManpowerSupportPage() {
  const otherServices = coreServiceOrder.filter(
    (item) => item.slug !== "calibration-manpower-support"
  );

  return (
    <>
      <PageHero
        image="/assets/hero/all-pages-hero.png"
        title="Skilled Calibration Professionals. Reliable Technical Support."
        subtitle="Get access to experienced calibration engineers and technical personnel to support your organization's calibration activities. We help businesses find suitable technical professionals based on their operational requirements."
        actions={
          <>
            <Link className="button button--light" to="#enquire">
              <span>Request Manpower</span>
              <ArrowRightIcon />
            </Link>
            <Link className="button button--ghost" to="/contact">
              <span>Contact Us</span>
            </Link>
          </>
        }
      />

      <div className="svc-breadcrumb-wrap">
        <nav className="container svc-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span className="svc-breadcrumb-sep" aria-hidden="true">/</span>
          <Link to="/services">Services</Link>
          <span className="svc-breadcrumb-sep" aria-hidden="true">/</span>
          <span aria-current="page">Calibration Manpower Support</span>
          <Link className="svc-back-link" to="/services">
            <Glyph name="arrowRight" className="svc-back-icon" />
            Back to Services
          </Link>
        </nav>
      </div>

      <section className="section section--soft svc-intro-section">
        <div className="container svc-intro-grid">
          <div className="svc-intro-copy reveal reveal-left">
            <SectionHeading
              align="start"
              eyebrow="Service Overview"
              title="Technical manpower for"
              highlight="calibration operations"
            />
            <p>
              When your calibration workload grows beyond internal capacity, MAPS helps arrange
              qualified and experienced calibration professionals who can support your laboratory
              and on-site activities.
            </p>
            <p>
              Every requirement is reviewed individually. We recommend suitable personnel based on
              your instrument scope, technical expectations and engagement duration, and confirm
              availability before deployment.
            </p>
            <div className="svc-intro-actions">
              <Link className="button" to="#enquire">
                <span>Request Manpower</span>
                <Glyph name="arrowRight" />
              </Link>
              <Link className="svc-secondary-button" to="/services">
                Browse all services
                <ArrowRightIcon />
              </Link>
            </div>
          </div>
          <div className="svc-intro-visual reveal reveal-right">
            <img
              src={asset("labs/ecl.png")}
              alt="Calibration engineer working with industrial measurement instruments"
              width="1096"
              height="896"
              loading="lazy"
            />
            <div className="svc-intro-badge">
              <span className="svc-intro-badge-icon"><Glyph name="users" /></span>
              <span>
                <small>Requirement-based</small>
                <strong>Arranged by MAPS</strong>
              </span>
            </div>
          </div>
        </div>

        <div className="container svc-outline">
          <div className="svc-outline-item reveal">
            <Glyph name="checkCircle" />
            <span>Experienced calibration professionals</span>
          </div>
          <div className="svc-outline-item reveal">
            <Glyph name="checkCircle" />
            <span>Matched to your instrument scope</span>
          </div>
          <div className="svc-outline-item reveal">
            <Glyph name="checkCircle" />
            <span>Availability confirmed per requirement</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            className="reveal"
            eyebrow="What We Provide"
            title="Calibration"
            highlight="Personnel Support"
          >
            <p>
              MAPS can arrange experienced professionals across the following calibration roles,
              subject to your specific requirement and current availability.
            </p>
          </SectionHeading>
          <div className="svc-feature-grid">
            {manpowerPersonnelCategories.map((category) => (
              <article className="svc-feature-card reveal" key={category.title}>
                <span className="maps-add-icon"><Glyph name={category.icon} /></span>
                <h3>{category.title}</h3>
                <p>{category.text}</p>
              </article>
            ))}
          </div>
          <p className="manpower-availability-note reveal">
            <Glyph name="shield" />
            <span>
              Personnel categories are presented as support options MAPS can arrange. Deployment is
              confirmed against your requirements and resource availability â€” availability is not
              guaranteed for every category at all times.
            </span>
          </p>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHeading
            className="reveal"
            eyebrow="Our Process"
            title="How we arrange"
            highlight="technical support"
          />
          <div className="svc-process-grid">
            {manpowerProcess.map((step, index) => (
              <article className="svc-step reveal" key={step.title}>
                <span className="svc-step-number">{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            className="reveal"
            eyebrow="Why MAPS"
            title="A calibration partner,"
            highlight="not a generic staffing agency"
          />
          <div className="svc-why-grid">
            {manpowerWhyMaps.map((item) => (
              <article className="svc-why-card reveal" key={item.title}>
                <span className="svc-why-icon"><Glyph name={item.icon} /></span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section svc-enquiry-section" id="enquire">
        <div className="container">
          <div className="svc-enquiry-panel reveal reveal-zoom">
            <div className="svc-enquiry-copy">
              <span className="contact-kicker">Request Manpower / Contact Us</span>
              <h2>
                Discuss your <span>Calibration Manpower</span> requirement
              </h2>
              <p>
                Share your instrument disciplines, qualification expectations, work location and
                duration. We will review the requirement and confirm suitable personnel options and
                availability.
              </p>
              <div className="svc-enquiry-actions">
                <Link className="button button--light" to="/contact#enquiry">
                  <span>Contact MAPS</span>
                  <ArrowRightIcon />
                </Link>
                <a
                  className="button button--ghost"
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Chat on WhatsApp</span>
                  <WhatsAppIcon />
                </a>
              </div>
            </div>
            <div className="svc-enquiry-contacts">
              <a className="svc-enquiry-contact" href="tel:+919585671997">
                <span className="svc-enquiry-icon"><PhoneIcon /></span>
                <span>
                  <small>Call us</small>
                  <strong>+91 9585671997</strong>
                </span>
              </a>
              <div className="svc-enquiry-contact">
                <span className="svc-enquiry-icon"><MailIcon /></span>
                <span>
                  <small>Mail us</small>
                  <strong>
                    <a href="mailto:Maps.Instruments@gmail.com">Maps.Instruments@gmail.com</a>
                    <br />
                    <a href="mailto:info.mapsinstruments@gmail.com">info.mapsinstruments@gmail.com</a>
                  </strong>
                </span>
              </div>
              <div className="svc-enquiry-contact">
                <span className="svc-enquiry-icon"><PinIcon /></span>
                <span>
                  <small>Visit us</small>
                  <strong>
                    2/350A, Gandhi Nagar, Pillayar Kovil Street,
                    <br />
                    108, Manimangalam Village, Padappai,
                    <br />
                    Kanchipuram - 601301
                  </strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section svc-other-section">
        <div className="container">
          <div className="svc-other-heading reveal">
            <span className="contact-kicker">Keep Exploring</span>
            <h2>Our other core services</h2>
          </div>
          <div className="svc-other-grid">
            {otherServices.map((item) => (
              <Link className="svc-other-card reveal" to={item.path} key={item.slug}>
                <span className="svc-other-icon"><Glyph name={item.icon} /></span>
                <span className="svc-other-title">{item.title}</span>
                <Glyph className="svc-other-arrow" name="arrowRight" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand staticBackground />
    </>
  );
}

