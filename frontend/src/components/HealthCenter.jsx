import React from "react";
import { Link } from "react-router-dom";
import { IconWhatsApp, IconArrowRight } from "./icons";
import { SPECIALTY_ICONS } from "./specialtyIcons";
import { consultasLink } from "../data";
import { useLang } from "../i18n/LanguageContext";

// En la portada lleva título y enlace a la página; en /health-center el título ya está en el encabezado.
export default function HealthCenter({ home = false }) {
  const { t } = useLang();
  const h = t.health;
  return (
    <section className="health-center section-pad" id="health-center" data-testid="health-center">
      <div className="container">
        <div className="section-head center reveal">
          {home ? (
            <>
              <p className="eyebrow">{h.eyebrow}</p>
              <h2>{h.title}</h2>
              <p>{h.sub}</p>
            </>
          ) : (
            <h2>{h.specialtiesTitle}</h2>
          )}
        </div>
        <ul className="hc-grid reveal">
          {h.specialties.map((s, i) => (
            <li key={s}>
              <span className="hc-ico">{SPECIALTY_ICONS[i]}</span>
              <span>{s}</span>
            </li>
          ))}
        </ul>
        <div className="hc-actions reveal">
          <a href={consultasLink(t.wa.turno)} target="_blank" rel="noopener noreferrer" className="btn btn-navy hc-cta" data-testid="health-center-cta">
            <IconWhatsApp /> {h.cta}
          </a>
          {home && (
            <Link to="/health-center" className="segment-link" data-testid="health-center-more">{h.more} <IconArrowRight /></Link>
          )}
        </div>
      </div>
    </section>
  );
}
