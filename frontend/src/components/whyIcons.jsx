import React from "react";

// Iconos de dos tonos para "Por qué Horvath": relleno suave (.f) y trazo encima.
const Svg = ({ children }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const f = { fill: "currentColor", fillOpacity: 0.28, stroke: "none" };

export const WHY_ICONS = {
  // Medalla con estrella
  award: <Svg><path d="M16 28l-5 15 7-2 4 5 4-13M32 28l5 15-7-2-4 5-4-13" /><circle cx="24" cy="18" r="14" {...f} /><circle cx="24" cy="18" r="14" /><path d="M24 10.500l2.300 4.700 5.200.800-3.800 3.600.9 5.100-4.600-2.400-4.600 2.400.9-5.100-3.800-3.600 5.200-.800Z" /></Svg>,
  // Copo de nieve
  snowflake: <Svg><path d="M24 14l8.700 5v10L24 34l-8.700-5V19Z" {...f} /><path d="M24 4v40M6.700 14l34.600 20M6.700 34l34.600-20" /><path d="M19 7l5 5 5-5M19 41l5-5 5 5M6 21l7-2-2-7M42 27l-7 2 2 7M6 27l7 2-2 7M42 21l-7-2 2-7" /></Svg>,
  // Matraz con burbujas
  flask: <Svg><path d="M13.500 31h21l5 8.500A3 3 0 0 1 37 44H11a3 3 0 0 1-2.500-4.500Z" {...f} /><path d="M18 5h12M20 5v13L8.500 39.500A3 3 0 0 0 11 44h26a3 3 0 0 0 2.500-4.500L28 18V5" /><path d="M13.500 31h21" /><circle cx="21" cy="37" r="1.600" /><circle cx="28" cy="35" r="1" /></Svg>,
  // Personas unidas: aliados
  handshake: <Svg><circle cx="24" cy="14" r="7" {...f} /><circle cx="24" cy="14" r="7" /><path d="M12 42v-4a12 12 0 0 1 24 0v4" /><circle cx="8.500" cy="20" r="4.500" /><circle cx="39.500" cy="20" r="4.500" /><path d="M3 38v-2a8 8 0 0 1 9-8M45 38v-2a8 8 0 0 0-9-8" /></Svg>,
};
