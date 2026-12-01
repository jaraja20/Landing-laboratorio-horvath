import React from "react";

const Svg = ({ children }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export const SPECIALTY_ICONS = [
  // Medicina general: estetoscopio
  <Svg><path d="M12 7H9v11a10 10 0 0 0 20 0V7h-3" /><path d="M19 28v4a8.5 8.5 0 0 0 17 0v-3" /><circle cx="36" cy="24" r="5" /></Svg>,
  // Medicina laboral: maletín con cruz
  <Svg><rect x="6" y="15" width="36" height="25" rx="5" /><path d="M17 15v-4a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4" /><path d="M24 21v13M17.500 27.500h13" /></Svg>,
  // Cardiología: corazón con pulso
  <Svg><path d="M24 41S7 31 7 18.500A9.500 9.500 0 0 1 24 13a9.500 9.500 0 0 1 17 5.500C41 31 24 41 24 41Z" /><path d="M8 24h9l3-6 6 12 3-6h11" /></Svg>,
  // Pediatría: carita de bebé
  <Svg><circle cx="24" cy="26" r="16" /><path d="M24 10c0-4 6-5 6-1s-4 3-4 1" /><circle cx="18" cy="24" r="1.200" /><circle cx="30" cy="24" r="1.200" /><path d="M18 32c3.500 3 8.500 3 12 0" /></Svg>,
  // Endocrinología: tiroides
  <Svg><path d="M20 6v36M28 6v36" opacity="0.450" /><path d="M20 24C17 14 9 13 8 22s6 19 12 13c2-2 2-4 4-4s2 2 4 4c6 6 13-4 12-13s-9-8-12 2c-1 3-7 3-8 0Z" /></Svg>,
  // Inmunología: escudo
  <Svg><path d="M24 5 8 11v12c0 10 7 17 16 20 9-3 16-10 16-20V11L24 5Z" /><circle cx="24" cy="23" r="6" /><path d="M24 13v4M24 29v4M14 23h4M30 23h4" /></Svg>,
  // Psicología: cabeza
  <Svg><path d="M13 42v-8c-4-3-6-7-6-13C7 12 14 6 23 6c10 0 16 7 16 15l3 7h-4v5a4 4 0 0 1-4 4h-4v5" /><path d="M23 28s-7-4-7-9a3.800 3.800 0 0 1 7-2 3.800 3.800 0 0 1 7 2c0 5-7 9-7 9Z" /></Svg>,
  // Nutrición: manzana
  <Svg><path d="M24 15c-5-4-16-3-16 10 0 9 6 17 11 17 2 0 3-1.500 5-1.500s3 1.500 5 1.500c5 0 11-8 11-17 0-13-11-14-16-10Z" /><path d="M24 15c0-4 1-7 4-9" /><path d="M27 9c3-4 8-4 10-3-1 4-6 6-10 3Z" /></Svg>,
  // Fonoaudiología: voz
  <Svg><path d="M6 11a5 5 0 0 1 5-5h26a5 5 0 0 1 5 5v18a5 5 0 0 1-5 5H21l-10 8v-8a5 5 0 0 1-5-5V11Z" /><path d="M15 18v4M21 14v12M27 17v6M33 15v10" /></Svg>,
  // Medicina estética: destellos
  <Svg><path d="M20 10c2 11 5 14 16 16-11 2-14 5-16 16-2-11-5-14-16-16 11-2 14-5 16-16Z" /><path d="M37 5c.800 5 2 6.200 7 7-5 .800-6.200 2-7 7-.800-5-2-6.200-7-7 5-.800 6.200-2 7-7Z" /></Svg>,
];
