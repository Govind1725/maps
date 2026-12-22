import { Link } from "react-router-dom";
import { labData } from "../../data/labData";
import LabDisciplineIcon from "./LabDisciplineIcon";

export default function CapabilityStrip() {
  return (
    <section className="capability-strip" id="lab-disciplines">
      <div className="capability-runway" aria-label="Accredited calibration lab disciplines">
        <div className="capability-track">
          {[0, 1].map((copy) => (
            <div className="capability-track-group" key={copy} aria-hidden={copy === 1 ? "true" : undefined}>
              {labData.map((lab) => (
                <Link
                  className="capability-pillar"
                  key={`${copy}-${lab.id}`}
                  to={`/services#${lab.id}`}
                  tabIndex={copy === 1 ? -1 : undefined}
                  title={`Explore ${lab.name}`}
                >
                  <div className="capability-icon">
                    <LabDisciplineIcon name={lab.id} />
                  </div>
                  <div className="capability-copy">
                    <span>{lab.name}</span>
                    <small>{lab.tagline}</small>
                  </div>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
