import React from "react";
import { CERT_IMAGES } from "../data";
import { useLang } from "../i18n/LanguageContext";

export default function Certificaciones() {
  const { t } = useLang();
  const c = t.certs;
  return (
    <section className="certs section-pad" id="certificaciones" data-testid="certificaciones">
      <div className="container">
        <div className="section-head center reveal">
          <p className="eyebrow">{c.eyebrow}</p>
          <h2>{c.title}</h2>
        </div>
        <div className="certs-grid reveal-stagger reveal">
          {c.items.map((text, i) => (
            <a className="cert-card" key={CERT_IMAGES[i]} href={CERT_IMAGES[i]} target="_blank" rel="noopener noreferrer">
              <img src={CERT_IMAGES[i]} alt={text} loading="lazy" width="1125" height="1570" />
              <strong>{text}</strong>
              <span>{c.view}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
