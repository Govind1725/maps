import { asset } from "../../data/assets";

function resolveHeroImage(image) {
  if (!image) return "";
  if (/^(https?:)?\/\//.test(image) || image.startsWith("/") || image.startsWith("data:")) {
    return image;
  }
  return asset(image);
}

export default function PageHero({ image, title, subtitle, actions }) {
  const bg = resolveHeroImage(image);
  return (
    <section
      className={`page-hero${subtitle ? " page-hero--contact" : ""}${actions ? " page-hero--actions" : ""}`}
      style={{ backgroundImage: `url("${bg}")` }}
    >
      {subtitle || actions ? (
        <div className="page-hero-content">
          <h1>{title}</h1>
          {subtitle ? <p>{subtitle}</p> : null}
          {actions ? <div className="page-hero-actions">{actions}</div> : null}
        </div>
      ) : (
        <h1>{title}</h1>
      )}
    </section>
  );
}
