import { Link } from "react-router-dom";
import { asset } from "../../data/assets";
import CountUp from "../common/CountUp";

export function ArrowRightIcon({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="4" y1="12" x2="18" y2="12" />
      <polyline points="12 6 18 12 12 18" />
    </svg>
  );
}

const industries = [
  {
    id: "oil-gas",
    title: "Oil & Gas",
    image: "industries/card-gas-oil.png",
  },
  {
    id: "pharma-healthcare",
    title: "Pharma & Healthcare",
    image: "reference/industries/healthcare.png",
  },
  {
    id: "automotive",
    title: "Automotive",
    image: "industries/automobile.png",
  },
  {
    id: "manufacturing",
    title: "Manufacturing",
    image: "industries/manufacturing.png",
  },
  {
    id: "food-processing",
    title: "Food Processing",
    image: "reference/industries/hospitality.png",
  },
  {
    id: "electrical-electronics",
    title: "Electrical & Electronics",
    image: "reference/industries/corporate_it.png",
  },
  {
    id: "government-psus",
    title: "Government & PSUs",
    image: "reference/industries/banking_finance.png",
  },
  {
    id: "research-labs",
    title: "Research & Testing Labs",
    image: "pages/techno-lab.jpg",
  },
];

export default function IndustryGrid() {
  return (
    <section className="expertise-section ind-showcase-section" id="industries">
      <div className="container">
        <div className="ind-showcase-shell">
          {/* Top Curved Blue Header Bar */}
          <div className="ind-top-bar">
            <div className="ind-top-copy">
              <span className="ind-eyebrow">OUR EXPERTISE</span>
              <h2 className="ind-title">Industries We Serve</h2>
            </div>
            <Link to="/services" className="ind-top-cta">
              <span>Explore Our Industries</span>
              <ArrowRightIcon className="ind-cta-arrow" />
            </Link>
          </div>

          {/* 8 Circular Industry Items Row */}
          <div className="ind-circles-grid" role="list" aria-label="Industries we serve">
            {industries.map((item) => (
              <Link
                to="/services"
                className="ind-circle-item"
                key={item.id}
                role="listitem"
              >
                <div className="ind-circle-frame">
                  <img
                    src={asset(item.image)}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <span className="ind-circle-label">{item.title}</span>
              </Link>
            ))}
          </div>

          {/* Stats Strip */}
          <div className="ind-stats-row">
            <div className="ind-stat">
              <strong>
                <CountUp value={8} suffix="+" />
              </strong>
              <span>Industries Covered</span>
            </div>
            <div className="ind-stat-sep" aria-hidden="true" />
            <div className="ind-stat">
              <strong>
                <CountUp value={500} suffix="+" />
              </strong>
              <span>Clients Worldwide</span>
            </div>
            <div className="ind-stat-sep" aria-hidden="true" />
            <div className="ind-stat">
              <strong>
                <CountUp value={99.9} suffix="%" />
              </strong>
              <span>Accuracy &amp; Reliability</span>
            </div>
          </div>

          {/* Bottom Curved Banner */}
          <div className="ind-bottom-banner">
            <p>Comprehensive Calibration Solutions for a Wide Range of Industries</p>
          </div>
        </div>
      </div>
    </section>
  );
}
