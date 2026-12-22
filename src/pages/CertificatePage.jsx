import PageHero from "../components/common/PageHero";
import SectionHeading from "../components/common/SectionHeading";
import ProcurementSection from "../components/home/ProcurementSection";
import CertificateVerificationSection from "../components/additions/CertificateVerificationSection";
import CtaBand from "../components/home/CtaBand";

const accreditationItems = [
  { title: "Certificate of Accreditation", note: "Will be updated shortly" },
  { title: "SAAC Accreditation", note: "Will be updated shortly" },
  { title: "NABL Accreditation", note: "Will be updated shortly" }
];

export default function CertificatePage() {
  return (
    <>
      <PageHero image="/assets/hero/all-pages-hero.png" title="Certificate" />
      <section className="section">
        <div className="container">
          <SectionHeading
            className="reveal"
            eyebrow="Quality &amp; Standards"
            title="Accreditation &"
            highlight="Certifications"
          />
          <div className="certificates-grid">
            {accreditationItems.map((item) => (
              <div className="certificate-card reveal" key={item.title}>
                <div className="certificate-status">
                  <h3>{item.title}</h3>
                  <p>{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ProcurementSection />
      <CertificateVerificationSection />
      <CtaBand />
    </>
  );
}

