import PageHero from "../components/common/PageHero";
import ClientMarquee from "../components/home/ClientMarquee";
import CtaBand from "../components/home/CtaBand";

export default function ClientsPage() {
  return (
    <>
      <PageHero image="/assets/hero/all-pages-hero.png" title="Our Happy Clients" />
      <section className="clients-gallery" aria-label="Our clients">
        <ClientMarquee className="reveal" start={1} end={8} direction="left" />
        <ClientMarquee className="reveal" start={9} end={17} direction="right" />
      </section>
      <CtaBand />
    </>
  );
}

