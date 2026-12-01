import React, { useEffect, useRef } from "react";
import { ALIANZA_LOGOS } from "../data";
import { useLang } from "../i18n/LanguageContext";
import { IconArrowRight } from "./icons";

const SPEED = 38; // píxeles por segundo
const RESUME_MS = 3000; // espera antes de volver a moverse solo

// Carrusel que avanza solo y además se puede arrastrar, deslizar o mover con flechas.
// Los logos van tres veces seguidas y la posición se mantiene en la copia del medio.
export default function Partners() {
  const { t } = useLang();
  const box = useRef(null);
  const ctl = useRef({ hover: false, touch: false, drag: null, holdUntil: 0 });

  const copyWidth = () => {
    const items = box.current.querySelectorAll(".partner-logo");
    return items[ALIANZA_LOGOS.length].offsetLeft - items[0].offsetLeft;
  };
  const wrap = (x) => {
    const w = copyWidth();
    while (x >= 2 * w) x -= w;
    while (x < w) x += w;
    return x;
  };
  const hold = () => { ctl.current.holdUntil = performance.now() + RESUME_MS; };

  useEffect(() => {
    const el = box.current;
    const c = ctl.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollLeft = copyWidth();
    let pos = el.scrollLeft;
    let written = el.scrollLeft;
    let last = performance.now();
    let raf;
    const tick = (now) => {
      const dt = Math.min(now - last, 60) / 1000;
      last = now;
      // Si la posición cambió sin que la escribiéramos, la movió la persona
      if (Math.abs(el.scrollLeft - written) > 2) {
        c.holdUntil = Math.max(c.holdUntil, now + 600);
        written = el.scrollLeft;
        pos = el.scrollLeft;
      }
      if (!still && !c.hover && !c.touch && !c.drag && now > c.holdUntil) {
        pos = wrap(pos + SPEED * dt);
        el.scrollLeft = pos;
        written = el.scrollLeft;
      } else {
        pos = el.scrollLeft;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    box.current.scrollLeft = wrap(box.current.scrollLeft);
    ctl.current.drag = { x: e.clientX, left: box.current.scrollLeft };
    box.current.setPointerCapture(e.pointerId);
    box.current.classList.add("dragging");
  };
  const onPointerMove = (e) => {
    const d = ctl.current.drag;
    if (d) box.current.scrollLeft = d.left - (e.clientX - d.x);
  };
  const endDrag = () => {
    if (!ctl.current.drag) return;
    ctl.current.drag = null;
    box.current.classList.remove("dragging");
    hold();
  };

  const move = (dir) => {
    hold();
    box.current.scrollLeft = wrap(box.current.scrollLeft);
    box.current.scrollBy({ left: dir * 376, behavior: "smooth" });
  };

  const logos = [0, 1, 2].map((copy) =>
    ALIANZA_LOGOS.map((src, i) => (
      <div className="partner-logo" key={`${copy}-${i}`} aria-hidden={copy !== 1}>
        <img src={src} alt={copy === 1 ? "Institución aliada de Laboratorios Horvath" : ""} loading="lazy" draggable="false" />
      </div>
    ))
  );

  return (
    <section className="partners section-pad" data-testid="partners">
      <div className="container">
        <div className="section-head center reveal">
          <p className="eyebrow">{t.alianzas.eyebrow}</p>
          <h2>{t.alianzas.title}</h2>
        </div>
      </div>
      <div
        className="partners-marquee reveal"
        ref={box}
        tabIndex={0}
        data-testid="partners-scroller"
        onPointerEnter={(e) => { if (e.pointerType === "mouse") ctl.current.hover = true; }}
        onPointerLeave={(e) => { if (e.pointerType === "mouse") ctl.current.hover = false; }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onTouchStart={() => { ctl.current.touch = true; box.current.scrollLeft = wrap(box.current.scrollLeft); }}
        onTouchEnd={() => { ctl.current.touch = false; hold(); }}
        onTouchCancel={() => { ctl.current.touch = false; hold(); }}
        onWheel={hold}
        onKeyDown={hold}
      >
        <div className="partners-track">{logos}</div>
      </div>
      <div className="partners-nav">
        <button type="button" className="prev" onClick={() => move(-1)} aria-label={t.alianzas.prev} data-testid="partners-prev"><IconArrowRight /></button>
        <button type="button" onClick={() => move(1)} aria-label={t.alianzas.next} data-testid="partners-next"><IconArrowRight /></button>
      </div>
    </section>
  );
}
