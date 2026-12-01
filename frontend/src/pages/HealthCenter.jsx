import React from "react";
import PageFade from "../components/PageFade";
import Breadcrumb from "../components/Breadcrumb";
import HealthCenterSection from "../components/HealthCenter";
import Certificaciones from "../components/Certificaciones";
import BrandPhrase from "../components/BrandPhrase";
import { IconWhatsApp } from "../components/icons";
import { consultasLink, HISTORY_IMG } from "../data";
import { useLang } from "../i18n/LanguageContext";

export default function HealthCenter() {
  const { t } = useLang();
  const h = t.health;
  return (
    <PageFade>
      <section className="page-hero hc-hero" data-testid="health-center-hero">
        <div className="hc-hero-bg" style={{ backgroundImage: `url(${HISTORY_IMG})` }} />
        <div className="container">
          <p className="hero-eyebrow">{h.eyebrow}</p>
          <h1>{h.title}</h1>
          <p className="hero-sub">{h.sub}</p>
          <a href={consultasLink(t.wa.turno)} target="_blank" rel="noopener noreferrer" className="btn btn-cyan hc-cta">
            <IconWhatsApp /> {h.cta}
          </a>
        </div>
      </section>

      <Breadcrumb current={t.nav.healthCenter} />
      <HealthCenterSection />
      <BrandPhrase />
      <Certificaciones />
    </PageFade>
  );
}
