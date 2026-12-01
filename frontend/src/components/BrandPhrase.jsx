import React from "react";
import { BRAND_IMG } from "../data";
import { useLang } from "../i18n/LanguageContext";

export default function BrandPhrase() {
  const { t } = useLang();
  return (
    <section className="brand-phrase" data-testid="brand-phrase">
      <div className="bp-photo" role="img" aria-label={t.brandAlt} style={{ backgroundImage: `url(${BRAND_IMG})` }} />
      <div className="container">
        <p className="reveal">{t.brandPhrase}</p>
      </div>
    </section>
  );
}
