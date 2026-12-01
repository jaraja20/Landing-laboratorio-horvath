// Después de "react-scripts build": genera un HTML con el texto ya escrito para cada ruta,
// con su título, descripción y etiquetas para redes, más sitemap.xml.
const fs = require("fs");
const path = require("path");
const esbuild = require("esbuild");
const seo = require("../src/seo.json");

const root = path.join(__dirname, "..");
const build = path.join(root, "build");
const bundle = path.join(root, "node_modules", ".cache", "prerender.js");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

esbuild.buildSync({
  entryPoints: [path.join(root, "src", "prerender-entry.js")],
  bundle: true,
  platform: "node",
  outfile: bundle,
  loader: { ".js": "jsx" },
  jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"', "process.env.REACT_APP_BACKEND_URL": '""' },
  logLevel: "warning",
});

const { render } = require(bundle);
const template = fs.readFileSync(path.join(build, "index.html"), "utf8");
if (!template.includes('<div id="root"></div>')) throw new Error("No se encontró el contenedor #root");

for (const [route, meta] of Object.entries(seo.routes)) {
  const url = seo.site + route;
  const image = seo.site + seo.image;
  const tags = [
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="Laboratorios Horvath">`,
    `<meta property="og:locale" content="es_PY">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:title" content="${esc(meta.title)}">`,
    `<meta property="og:description" content="${esc(meta.description)}">`,
    `<meta property="og:image" content="${image}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(meta.title)}">`,
    `<meta name="twitter:description" content="${esc(meta.description)}">`,
    `<meta name="twitter:image" content="${image}">`,
  ].join("");

  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(meta.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${esc(meta.description)}">`)
    .replace("</head>", () => `${tags}</head>`)
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${route}">${render(route)}</div>`);

  const dir = path.join(build, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
  console.log("prerender", route);
}

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(build, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    Object.keys(seo.routes).map((r) => `  <url><loc>${seo.site}${r}</loc><lastmod>${today}</lastmod></url>\n`).join("") +
    `</urlset>\n`
);
console.log("sitemap.xml");
