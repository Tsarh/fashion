import { useState, useEffect, useCallback, useRef } from "react";

const GOOGLE_FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Jost:wght@300;400;500;600&display=swap');
`;

const PRODUCTS = [
  { id: 1,  name: "Manteau Cachemire Cru",       category: "femme",       price: 389, originalPrice: 556, promo: true,  promoLabel: "−30%", new: false, image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80",  hoverImage: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80", sizes: ["XS","S","M","L"],        desc: "Luxueux manteau en cachemire pur, doublure en soie ivoire. Coupe droite intemporelle signée par nos ateliers parisiens." },
  { id: 2,  name: "Robe Satinée Nuit",           category: "femme",       price: 215, originalPrice: null, promo: false, promoLabel: null,   new: true,  image: "https://images.unsplash.com/photo-1566206091558-7f218b696731?w=800&q=80",  hoverImage: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80", sizes: ["XS","S","M","L","XL"],   desc: "Robe en satin de soie bleu nuit, tombé fluide, dos nu. Une pièce qui transcende les saisons." },
  { id: 3,  name: "Blazer Oversize Crème",       category: "femme",       price: 178, originalPrice: 254, promo: true,  promoLabel: "−30%", new: false, image: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=800&q=80",  hoverImage: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80", sizes: ["S","M","L"],             desc: "Blazer oversize en laine crème, coupe architectural. À porter veste ouverte sur un body ou boutonnée comme une robe." },
  { id: 4,  name: "Pantalon Tailleur Ivoire",    category: "femme",       price: 145, originalPrice: null, promo: false, promoLabel: null,   new: false, image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80",  hoverImage: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800&q=80", sizes: ["XS","S","M","L"],        desc: "Pantalon tailleur à pinces, tissu crêpe de laine ivoire. Coupe palazzo, tombé parfait." },
  { id: 5,  name: "Costume Laine Marine",        category: "homme",       price: 425, originalPrice: 607, promo: true,  promoLabel: "−30%", new: false, image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&q=80",  hoverImage: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80", sizes: ["S","M","L","XL","XXL"],  desc: "Costume deux pièces en pure laine worsted bleu marine. Doublure en viscose, finitions cousues main." },
  { id: 6,  name: "Chemise Lin Écru",            category: "homme",       price: 89,  originalPrice: null, promo: false, promoLabel: null,   new: true,  image: "https://images.unsplash.com/photo-1563630423918-b58f07336ac9?w=800&q=80",  hoverImage: "https://images.unsplash.com/photo-1589310243389-96a5483213a8?w=800&q=80", sizes: ["S","M","L","XL"],        desc: "Chemise en lin lavé écru, col français, manches retroussables. La légèreté à l'état pur." },
  { id: 7,  name: "Pardessus Charcoal",          category: "homme",       price: 310, originalPrice: 443, promo: true,  promoLabel: "−30%", new: false, image: "https://images.unsplash.com/photo-1490609671051-3b8fb4978fa9?w=800&q=80",  hoverImage: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=80", sizes: ["S","M","L","XL"],        desc: "Grand pardessus en laine bouillie charcoal, col tailleur, poches plaquées. Silhouette architecturale." },
  { id: 8,  name: "Pull Merinos Graphite",       category: "homme",       price: 135, originalPrice: null, promo: false, promoLabel: null,   new: false, image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80",  hoverImage: "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=800&q=80", sizes: ["S","M","L","XL"],        desc: "Pull col rond en laine mérinos extra-fine graphite. Toucher doux, tenue parfaite lavage après lavage." },
  { id: 9,  name: "Sac Cuir Cognac",             category: "accessoires", price: 195, originalPrice: 279, promo: true,  promoLabel: "−30%", new: false, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",  hoverImage: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80", sizes: ["Unique"],              desc: "Sac à main en cuir pleine fleur cognac, coutures sellier, anses tressées. Fait à la main au Portugal." },
  { id: 10, name: "Ceinture Tressée Or",         category: "accessoires", price: 65,  originalPrice: null, promo: false, promoLabel: null,   new: false, image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=800&q=80",  hoverImage: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=800&q=80", sizes: ["Unique"],              desc: "Ceinture tressée en cuir doré, boucle carrée dorée à l'or fin. Élégance en trois tresses." },
  { id: 11, name: "Foulard Soie Imprimé",        category: "accessoires", price: 85,  originalPrice: 121, promo: true,  promoLabel: "−30%", new: true,  image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=80",  hoverImage: "https://images.unsplash.com/photo-1588117305388-c2631a279f82?w=800&q=80", sizes: ["Unique"],              desc: "Carré de soie twill 90×90 cm, motif floral exclusif. Ourlet roulotté à la main en atelier lyonnais." },
  { id: 12, name: "Chapeau Feutre Sable",        category: "accessoires", price: 110, originalPrice: null, promo: false, promoLabel: null,   new: false, image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800&q=80",  hoverImage: "https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?w=800&q=80", sizes: ["S/M","L/XL"],          desc: "Chapeau borsalino en feutre de laine sable, ruban grosgrain ton sur ton. Une silhouette qui parle." },
  { id: 13, name: "Escarpins Veau Noir",         category: "chaussures",  price: 210, originalPrice: 300, promo: true,  promoLabel: "−30%", new: false, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80",  hoverImage: "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=800&q=80", sizes: ["36","37","38","39","40","41"], desc: "Escarpins en veau velours noir, talon carré 7 cm, bout légèrement pointu. Confort toute la journée." },
  { id: 14, name: "Derby Cuir Cerise",           category: "chaussures",  price: 185, originalPrice: null, promo: false, promoLabel: null,   new: true,  image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=800&q=80",  hoverImage: "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800&q=80", sizes: ["40","41","42","43","44","45"], desc: "Derby en cuir box cerise, semelle cuir cousue Goodyear. Un classique revisité avec caractère." },
  { id: 15, name: "Bottines Chelsea Fauve",      category: "chaussures",  price: 245, originalPrice: 350, promo: true,  promoLabel: "−30%", new: false, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",  hoverImage: "https://images.unsplash.com/photo-1604671801908-6f0c6a092c05?w=800&q=80", sizes: ["36","37","38","39","40","41"], desc: "Bottines Chelsea en cuir grainé fauve, élastiques latéraux, talon bloc 4 cm. L'allure en toute saison." },
  { id: 16, name: "Mocassin Daim Nuit",          category: "chaussures",  price: 155, originalPrice: null, promo: false, promoLabel: null,   new: false, image: "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800&q=80",  hoverImage: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&q=80", sizes: ["40","41","42","43","44"], desc: "Mocassin en daim bleu nuit, semelle caoutchouc crêpe. Souplesse et caractère du cuir patiné." },
];

const CATEGORIES = [
  { slug: "femme",       label: "Femme",       image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=80",  count: 4 },
  { slug: "homme",       label: "Homme",       image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=80",  count: 4 },
  { slug: "accessoires", label: "Accessoires", image: "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=900&q=80", count: 4 },
  { slug: "chaussures",  label: "Chaussures",  image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=900&q=80",  count: 4 },
];

const HERO_SLIDES = [
  { image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1800&q=90", eyebrow: "Nouvelle Collection — Automne 2025", title: "L'Art de", titleEm: "S'Habiller", sub: "Des pièces pensées pour durer. Une élégance qui traverse les saisons.", cta: "Découvrir", nav: "femme" },
  { image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1800&q=90", eyebrow: "Collection Homme — Hiver 2025",     title: "Le Style",  titleEm: "Intemporel", sub: "Des coupes sobres, des matières nobles. La mode masculine à son meilleur.", cta: "Voir Homme", nav: "homme" },
  { image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1800&q=90", eyebrow: "Accessoires Exclusifs",               title: "Les",       titleEm: "Essentiels", sub: "Les pièces qui complètent, transforment, élèvent chaque tenue.", cta: "Voir les Pièces", nav: "accessoires" },
];

const LOOKBOOK = [
  { id: 1, image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=700&q=80", label: "Look Minimaliste" },
  { id: 2, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700&q=80", label: "Soirée Lumière" },
  { id: 3, image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=700&q=80", label: "Bureau Élégant" },
  { id: 4, image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=700&q=80", label: "Week-end Parisien" },
  { id: 5, image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=700&q=80", label: "Escapade Côtière" },
];

const css = `
${GOOGLE_FONTS}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body { font-family: 'Jost', sans-serif; background: #0A0A0A; color: #F0EDE8; overflow-x: hidden; }

:root {
  --noir: #0A0A0A;
  --noir2: #111111;
  --blanc: #F0EDE8;
  --or: #C4A35A;
  --or-clair: #DEC07A;
  --or-pale: rgba(196,163,90,0.12);
  --bordeaux: #7D1D35;
  --gris: #1E1E1E;
  --gris2: #2A2A2A;
  --gris3: #3A3A3A;
  --muted: #8A8580;
  --line: rgba(196,163,90,0.18);
}

.serif { font-family: 'Cormorant Garamond', Georgia, serif; }

/* ─── SCROLLBAR ─── */
::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: var(--noir); }
::-webkit-scrollbar-thumb { background: var(--gris3); border-radius: 2px; }

/* ─── NAV ─── */
.nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 200;
  height: 68px;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 2.5rem;
  transition: background 0.4s, border-color 0.4s;
}
.nav.scrolled {
  background: rgba(10,10,10,0.96);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--line);
}
.nav-logo {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.35rem; font-weight: 600; letter-spacing: 0.18em;
  color: var(--or); cursor: pointer; text-transform: uppercase;
  white-space: nowrap; flex-shrink: 0;
  display: flex; align-items: center; gap: 0.4rem;
}
.nav-logo-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--or); display: inline-block; }
.nav-center { display: flex; gap: 2rem; align-items: center; }
.nav-link {
  font-size: 0.7rem; letter-spacing: 0.14em; text-transform: uppercase; font-weight: 400;
  color: var(--muted); cursor: pointer; transition: color 0.2s; border: none; background: none;
  padding: 0; font-family: 'Jost', sans-serif; white-space: nowrap;
}
.nav-link:hover, .nav-link.active { color: var(--blanc); }
.nav-right { display: flex; align-items: center; gap: 1.2rem; flex-shrink: 0; }
.nav-icon-btn {
  background: none; border: none; cursor: pointer;
  color: var(--muted); transition: color 0.2s;
  display: flex; align-items: center; gap: 0.35rem;
  font-size: 0.7rem; letter-spacing: 0.1em; text-transform: uppercase;
  font-family: 'Jost', sans-serif; position: relative;
}
.nav-icon-btn:hover { color: var(--blanc); }
.nav-badge {
  position: absolute; top: -7px; right: -8px;
  background: var(--bordeaux); color: #fff;
  border-radius: 50%; width: 16px; height: 16px;
  font-size: 0.6rem; display: flex; align-items: center; justify-content: center;
}
.hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; background: none; border: none; padding: 4px; }
.hamburger span { display: block; width: 22px; height: 1.5px; background: var(--blanc); transition: all 0.3s; }
.hamburger.open span:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
.hamburger.open span:nth-child(2) { opacity: 0; }
.hamburger.open span:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }

/* ─── MOBILE MENU ─── */
.mobile-menu {
  display: none; position: fixed; inset: 0; z-index: 199;
  background: var(--noir); flex-direction: column;
  padding: 6rem 2rem 3rem; gap: 0;
  overflow-y: auto;
}
.mobile-menu.open { display: flex; }
.mobile-menu-link {
  display: flex; align-items: center; justify-content: space-between;
  padding: 1.2rem 0; border-bottom: 1px solid var(--gris);
  font-family: 'Cormorant Garamond', serif; font-size: 2rem;
  color: var(--blanc); cursor: pointer; background: none; border-left: none; border-right: none; border-top: none;
  width: 100%; text-align: left; letter-spacing: 0.04em;
}
.mobile-menu-link:hover { color: var(--or); }
.mobile-menu-sub { display: flex; flex-direction: column; gap: 1rem; margin-top: 2rem; }
.mobile-sub-link { font-size: 0.8rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); cursor: pointer; background: none; border: none; text-align: left; font-family: 'Jost', sans-serif; }

/* ─── SEARCH OVERLAY ─── */
.search-overlay {
  display: none; position: fixed; inset: 0; z-index: 198;
  background: rgba(10,10,10,0.97); backdrop-filter: blur(20px);
  align-items: flex-start; justify-content: center; padding-top: 10rem;
}
.search-overlay.open { display: flex; }
.search-inner { width: 100%; max-width: 640px; padding: 0 1.5rem; }
.search-input-wrap { position: relative; border-bottom: 1px solid var(--line); }
.search-input {
  width: 100%; background: none; border: none; outline: none;
  font-family: 'Cormorant Garamond', serif; font-size: 2.5rem;
  color: var(--blanc); padding: 1rem 0; letter-spacing: 0.03em;
}
.search-input::placeholder { color: var(--gris3); }
.search-close {
  position: absolute; right: 0; top: 50%; transform: translateY(-50%);
  background: none; border: none; color: var(--muted); cursor: pointer; font-size: 1.5rem;
}
.search-results { margin-top: 2rem; display: flex; flex-direction: column; gap: 0.75rem; }
.search-result-item {
  display: flex; align-items: center; gap: 1rem; padding: 0.75rem;
  cursor: pointer; transition: background 0.2s; border-radius: 2px;
}
.search-result-item:hover { background: var(--gris); }
.search-result-img { width: 50px; height: 60px; object-fit: cover; flex-shrink: 0; }
.search-result-name { font-family: 'Cormorant Garamond', serif; font-size: 1.05rem; color: var(--blanc); }
.search-result-price { font-size: 0.8rem; color: var(--or); }
.search-hint { font-size: 0.7rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); margin-top: 1.5rem; }

/* ─── HERO SLIDER ─── */
.hero { height: 100vh; position: relative; overflow: hidden; }
.hero-slide {
  position: absolute; inset: 0; transition: opacity 0.8s ease;
  opacity: 0; pointer-events: none;
}
.hero-slide.active { opacity: 1; pointer-events: auto; }
.hero-bg { position: absolute; inset: 0; background-size: cover; background-position: center; transition: transform 8s ease; }
.hero-slide.active .hero-bg { transform: scale(1.04); }
.hero-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(120deg, rgba(10,10,10,0.82) 0%, rgba(10,10,10,0.35) 65%, rgba(10,10,10,0.6) 100%);
}
.hero-content {
  position: absolute; bottom: 12vh; left: 0; right: 0;
  padding: 0 3rem; max-width: 780px;
}
.hero-eyebrow {
  font-size: 0.65rem; letter-spacing: 0.28em; text-transform: uppercase;
  color: var(--or); margin-bottom: 1.2rem; display: flex; align-items: center; gap: 0.75rem;
}
.hero-eyebrow::before { content: ''; display: block; width: 30px; height: 1px; background: var(--or); }
.hero-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(4rem, 9vw, 8rem); font-weight: 300; line-height: 0.95;
  color: var(--blanc); margin-bottom: 1.5rem;
}
.hero-title em { font-style: italic; color: var(--or); font-weight: 300; }
.hero-sub {
  font-size: 0.9rem; color: rgba(240,237,232,0.6); letter-spacing: 0.04em;
  margin-bottom: 2.5rem; line-height: 1.8; max-width: 420px;
}
.hero-dots {
  position: absolute; bottom: 2rem; right: 3rem;
  display: flex; gap: 0.6rem; align-items: center;
}
.hero-dot {
  width: 6px; height: 6px; border-radius: 50%; border: 1px solid var(--or);
  cursor: pointer; transition: all 0.3s; background: none;
}
.hero-dot.active { background: var(--or); }
.hero-scroll-hint {
  position: absolute; bottom: 2.5rem; left: 3rem;
  font-size: 0.6rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--muted);
  display: flex; align-items: center; gap: 0.75rem;
}
.hero-scroll-line { width: 30px; height: 1px; background: var(--muted); animation: scrollLine 2s infinite; }
@keyframes scrollLine { 0%,100%{opacity:0.3} 50%{opacity:1} }

/* ─── BUTTONS ─── */
.btn-outline {
  display: inline-flex; align-items: center; gap: 0.6rem;
  padding: 0.8rem 2rem; border: 1px solid var(--or); color: var(--or);
  font-size: 0.65rem; letter-spacing: 0.22em; text-transform: uppercase;
  cursor: pointer; background: none; transition: all 0.3s; font-family: 'Jost', sans-serif;
}
.btn-outline:hover { background: var(--or); color: var(--noir); }
.btn-solid {
  display: inline-flex; align-items: center; gap: 0.6rem;
  padding: 0.85rem 2rem; background: var(--or); color: var(--noir);
  font-size: 0.65rem; letter-spacing: 0.22em; text-transform: uppercase;
  cursor: pointer; border: 1px solid var(--or); transition: all 0.3s; font-family: 'Jost', sans-serif;
  font-weight: 500;
}
.btn-solid:hover { background: var(--or-clair); }
.btn-solid:disabled { opacity: 0.4; cursor: not-allowed; }
.btn-ghost {
  background: none; border: none; color: var(--muted); cursor: pointer;
  font-size: 0.65rem; letter-spacing: 0.14em; text-transform: uppercase;
  font-family: 'Jost', sans-serif; transition: color 0.2s; display: flex; align-items: center; gap: 0.5rem;
}
.btn-ghost:hover { color: var(--blanc); }

/* ─── TICKER BANNER ─── */
.ticker-wrap {
  background: var(--bordeaux); overflow: hidden; padding: 0.65rem 0; white-space: nowrap;
}
.ticker-track {
  display: inline-block; animation: ticker 22s linear infinite;
  font-size: 0.65rem; letter-spacing: 0.18em; text-transform: uppercase; color: #fff;
}
.ticker-track span { margin: 0 3rem; }
.ticker-track strong { color: var(--or-clair); }
@keyframes ticker { from{transform:translateX(0)} to{transform:translateX(-50%)} }

/* ─── SECTION COMMONS ─── */
.section { padding: 6rem 2.5rem; }
.section-sm { padding: 4rem 2.5rem; }
.eyebrow {
  font-size: 0.6rem; letter-spacing: 0.28em; text-transform: uppercase;
  color: var(--or); margin-bottom: 0.6rem; display: flex; align-items: center; gap: 0.75rem;
}
.section-h2 {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(2.2rem, 4.5vw, 3.5rem); font-weight: 300;
  color: var(--blanc); line-height: 1.1;
}
.section-h2 em { font-style: italic; }
.divider { border: none; border-top: 1px solid var(--line); margin: 0 2.5rem; }

/* ─── CATEGORY GRID ─── */
.cat-grid {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 2px;
  margin-top: 2.5rem;
}
.cat-card {
  position: relative; aspect-ratio: 2/3; overflow: hidden; cursor: pointer;
}
.cat-card img {
  width: 100%; height: 100%; object-fit: cover;
  transition: transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94); display: block;
  filter: brightness(0.75);
}
.cat-card:hover img { transform: scale(1.06); filter: brightness(0.9); }
.cat-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(to top, rgba(10,10,10,0.75) 0%, transparent 55%);
  display: flex; flex-direction: column; justify-content: flex-end; padding: 1.75rem;
  transition: background 0.4s;
}
.cat-label { font-family: 'Cormorant Garamond', serif; font-size: 1.9rem; color: var(--blanc); font-weight: 300; line-height: 1; }
.cat-sub { font-size: 0.6rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--or); margin-top: 0.35rem; }
.cat-count { font-size: 0.65rem; color: rgba(240,237,232,0.45); margin-top: 0.2rem; }

/* ─── PRODUCT GRID & CARD ─── */
.prod-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2rem 1.25rem; margin-top: 2.5rem; }
.prod-card { cursor: pointer; position: relative; }
.prod-img-wrap {
  aspect-ratio: 3/4; overflow: hidden; background: var(--gris);
  position: relative; margin-bottom: 0.9rem;
}
.prod-img-main, .prod-img-hover {
  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
  transition: opacity 0.5s ease, transform 0.6s ease;
}
.prod-img-hover { opacity: 0; }
.prod-card:hover .prod-img-main { opacity: 0; }
.prod-card:hover .prod-img-hover { opacity: 1; transform: scale(1.04); }
.prod-card:hover .prod-img-main { transform: scale(1.03); }
.prod-badge-wrap { position: absolute; top: 0.75rem; left: 0.75rem; display: flex; flex-direction: column; gap: 0.3rem; z-index: 2; }
.prod-badge {
  font-size: 0.55rem; letter-spacing: 0.14em; text-transform: uppercase;
  padding: 0.25rem 0.55rem; display: inline-block;
}
.prod-badge.promo { background: var(--bordeaux); color: #fff; }
.prod-badge.new { background: var(--or); color: var(--noir); }
.prod-actions {
  position: absolute; right: 0.75rem; top: 0.75rem;
  display: flex; flex-direction: column; gap: 0.5rem; z-index: 2;
  opacity: 0; transform: translateX(8px); transition: all 0.3s;
}
.prod-card:hover .prod-actions { opacity: 1; transform: translateX(0); }
.prod-action-btn {
  width: 34px; height: 34px; background: var(--noir2); border: 1px solid var(--gris2);
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; transition: all 0.2s; font-size: 0.85rem;
}
.prod-action-btn:hover, .prod-action-btn.active { background: var(--or); border-color: var(--or); }
.quick-add-bar {
  position: absolute; bottom: 0; left: 0; right: 0;
  background: rgba(10,10,10,0.92); backdrop-filter: blur(8px);
  padding: 0.5rem; display: flex; gap: 0.35rem; flex-wrap: wrap;
  transform: translateY(100%); transition: transform 0.3s; z-index: 3; justify-content: center;
}
.prod-card:hover .quick-add-bar { transform: translateY(0); }
.qa-size-btn {
  padding: 0.25rem 0.45rem; background: none; border: 1px solid var(--gris3);
  color: var(--muted); font-size: 0.55rem; cursor: pointer; transition: all 0.2s;
  font-family: 'Jost', sans-serif; letter-spacing: 0.08em;
}
.qa-size-btn:hover { border-color: var(--or); color: var(--or); }
.prod-name { font-family: 'Cormorant Garamond', serif; font-size: 1.05rem; color: var(--blanc); margin-bottom: 0.2rem; font-weight: 400; }
.prod-prices { display: flex; gap: 0.6rem; align-items: baseline; }
.prod-price { font-size: 0.85rem; color: var(--or); }
.prod-original { font-size: 0.75rem; color: var(--muted); text-decoration: line-through; }
.prod-cat { font-size: 0.55rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--muted); margin-bottom: 0.3rem; }

/* ─── LOOKBOOK STRIP ─── */
.lookbook-strip {
  display: flex; gap: 3px; overflow-x: auto; scrollbar-width: none; padding: 0 2.5rem;
  scroll-snap-type: x mandatory;
}
.lookbook-strip::-webkit-scrollbar { display: none; }
.lookbook-item {
  flex: 0 0 calc(20% - 3px); min-width: 180px; aspect-ratio: 2/3;
  overflow: hidden; position: relative; cursor: pointer; scroll-snap-align: start;
}
.lookbook-item img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s ease; }
.lookbook-item:hover img { transform: scale(1.05); }
.lookbook-item-label {
  position: absolute; bottom: 0; left: 0; right: 0;
  background: linear-gradient(to top, rgba(10,10,10,0.75) 0%, transparent 70%);
  padding: 1.5rem 0.9rem 0.9rem;
  font-size: 0.6rem; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(240,237,232,0.75);
}

/* ─── VALUES STRIP ─── */
.values-strip {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 0;
  border-top: 1px solid var(--line); border-bottom: 1px solid var(--line);
  margin: 0 2.5rem;
}
.value-item {
  padding: 2.5rem 2rem; text-align: center;
  border-right: 1px solid var(--line);
}
.value-item:last-child { border-right: none; }
.value-icon { font-size: 1.4rem; margin-bottom: 0.75rem; }
.value-title { font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; color: var(--blanc); margin-bottom: 0.4rem; }
.value-sub { font-size: 0.7rem; color: var(--muted); line-height: 1.6; }

/* ─── NEWSLETTER SECTION ─── */
.newsletter-section {
  background: var(--gris); padding: 5rem 2.5rem; text-align: center;
  position: relative; overflow: hidden;
}
.newsletter-section::before {
  content: ''; position: absolute; inset: 0;
  background: radial-gradient(ellipse at 50% 0%, rgba(196,163,90,0.08) 0%, transparent 70%);
}
.newsletter-form {
  display: flex; max-width: 460px; margin: 2rem auto 0; gap: 0;
  border: 1px solid var(--line);
}
.newsletter-input {
  flex: 1; background: none; border: none; outline: none; padding: 0.85rem 1.2rem;
  color: var(--blanc); font-size: 0.8rem; font-family: 'Jost', sans-serif;
}
.newsletter-input::placeholder { color: var(--muted); }
.newsletter-btn {
  background: var(--or); color: var(--noir); border: none; padding: 0.85rem 1.5rem;
  font-size: 0.65rem; letter-spacing: 0.16em; text-transform: uppercase; cursor: pointer;
  font-family: 'Jost', sans-serif; font-weight: 500; white-space: nowrap; transition: background 0.2s;
}
.newsletter-btn:hover { background: var(--or-clair); }

/* ─── PRODUCT PAGE ─── */
.prod-page-wrap { padding: 7rem 2.5rem 5rem; }
.prod-page-grid { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 5rem; max-width: 1200px; margin: 0 auto; }
.prod-gallery { display: flex; flex-direction: column; gap: 3px; }
.prod-gallery-main { aspect-ratio: 3/4; overflow: hidden; }
.prod-gallery-main img { width: 100%; height: 100%; object-fit: cover; }
.prod-gallery-thumbs { display: flex; gap: 3px; }
.prod-gallery-thumb {
  width: 80px; height: 95px; overflow: hidden; cursor: pointer; opacity: 0.55; transition: opacity 0.2s; flex-shrink: 0;
}
.prod-gallery-thumb.active { opacity: 1; outline: 1px solid var(--or); }
.prod-gallery-thumb:hover { opacity: 0.85; }
.prod-gallery-thumb img { width: 100%; height: 100%; object-fit: cover; }
.prod-info-panel { padding-top: 1rem; }
.prod-info-panel .back-btn {
  display: flex; align-items: center; gap: 0.5rem; background: none; border: none;
  color: var(--muted); cursor: pointer; font-size: 0.65rem; letter-spacing: 0.12em; text-transform: uppercase;
  font-family: 'Jost', sans-serif; margin-bottom: 2rem; transition: color 0.2s;
}
.prod-info-panel .back-btn:hover { color: var(--blanc); }
.prod-info-name { font-family: 'Cormorant Garamond', serif; font-size: 2.2rem; font-weight: 300; color: var(--blanc); margin-bottom: 0.75rem; line-height: 1.2; }
.prod-info-price { font-size: 1.4rem; color: var(--or); }
.prod-info-original { font-size: 0.95rem; color: var(--muted); text-decoration: line-through; margin-left: 0.6rem; }
.prod-info-desc { font-size: 0.85rem; color: var(--muted); line-height: 1.9; margin: 1.5rem 0; }
.size-row-label { font-size: 0.6rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--muted); margin-bottom: 0.6rem; display: flex; justify-content: space-between; }
.size-guide-link { color: var(--or); cursor: pointer; }
.size-grid-wrap { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1.75rem; }
.size-btn {
  padding: 0.5rem 0.9rem; border: 1px solid var(--gris3); color: var(--muted);
  background: none; cursor: pointer; font-size: 0.7rem; font-family: 'Jost', sans-serif;
  transition: all 0.2s; letter-spacing: 0.05em;
}
.size-btn:hover { border-color: var(--or); color: var(--or); }
.size-btn.sel { border-color: var(--or); color: var(--or); background: var(--or-pale); }
.add-to-cart-btn {
  width: 100%; padding: 1rem; background: var(--or); color: var(--noir);
  border: none; font-size: 0.65rem; letter-spacing: 0.22em; text-transform: uppercase;
  cursor: pointer; font-family: 'Jost', sans-serif; font-weight: 500; transition: background 0.2s;
  margin-bottom: 0.75rem;
}
.add-to-cart-btn:hover { background: var(--or-clair); }
.add-to-cart-btn:disabled { opacity: 0.38; cursor: not-allowed; }
.wishlist-btn-full {
  width: 100%; padding: 0.9rem; border: 1px solid var(--gris3); background: none; color: var(--muted);
  font-size: 0.65rem; letter-spacing: 0.22em; text-transform: uppercase;
  cursor: pointer; font-family: 'Jost', sans-serif; transition: all 0.2s; margin-bottom: 1.5rem;
  display: flex; align-items: center; justify-content: center; gap: 0.5rem;
}
.wishlist-btn-full:hover, .wishlist-btn-full.active { border-color: var(--bordeaux); color: #E07090; }
.prod-perks {
  display: flex; flex-direction: column; gap: 0.6rem; padding-top: 1.5rem; border-top: 1px solid var(--line);
}
.prod-perk { display: flex; align-items: center; gap: 0.75rem; font-size: 0.72rem; color: var(--muted); }
.prod-perk-icon { font-size: 1rem; }
.prod-accordion { margin-top: 1.5rem; border-top: 1px solid var(--line); }
.accordion-item { border-bottom: 1px solid var(--line); }
.accordion-header {
  display: flex; justify-content: space-between; align-items: center;
  padding: 1rem 0; cursor: pointer; background: none; border: none; width: 100%; text-align: left;
  font-size: 0.65rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--muted);
  font-family: 'Jost', sans-serif; transition: color 0.2s;
}
.accordion-header:hover { color: var(--blanc); }
.accordion-body { padding: 0 0 1rem; font-size: 0.8rem; color: var(--muted); line-height: 1.8; display: none; }
.accordion-body.open { display: block; }

/* ─── CATEGORY PAGE ─── */
.cat-page-wrap { padding: 7rem 2.5rem 5rem; }
.cat-page-header { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 2.5rem; padding-bottom: 2rem; border-bottom: 1px solid var(--line); gap: 1rem; flex-wrap: wrap; }
.filter-bar { display: flex; gap: 0.5rem; flex-wrap: wrap; }
.filter-btn {
  padding: 0.45rem 1rem; border: 1px solid var(--gris3); background: none;
  color: var(--muted); font-size: 0.6rem; letter-spacing: 0.12em; text-transform: uppercase;
  cursor: pointer; font-family: 'Jost', sans-serif; transition: all 0.2s;
}
.filter-btn:hover, .filter-btn.active { border-color: var(--or); color: var(--or); }
.sort-select {
  background: none; border: 1px solid var(--gris3); color: var(--muted); padding: 0.45rem 0.8rem;
  font-size: 0.6rem; letter-spacing: 0.1em; text-transform: uppercase; cursor: pointer;
  font-family: 'Jost', sans-serif; outline: none; transition: border-color 0.2s;
  -webkit-appearance: none;
}
.sort-select:hover { border-color: var(--or); }
.sort-select option { background: var(--noir2); color: var(--blanc); }

/* ─── PROMO PAGE ─── */
.promo-page-wrap { padding: 7rem 2.5rem 5rem; }
.promo-banner-cards {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px;
  border: 1px solid var(--line); margin-bottom: 3.5rem;
}
.promo-banner-card { padding: 2rem; text-align: center; border-right: 1px solid var(--line); }
.promo-banner-card:last-child { border-right: none; }
.promo-banner-val { font-family: 'Cormorant Garamond', serif; font-size: 2.2rem; color: var(--or); margin-bottom: 0.3rem; }
.promo-banner-lbl { font-size: 0.6rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--muted); }

/* ─── CART ─── */
.cart-wrap { padding: 7rem 2.5rem 5rem; max-width: 1000px; margin: 0 auto; }
.cart-grid { display: grid; grid-template-columns: 1fr 360px; gap: 3rem; }
.cart-items { border-top: 1px solid var(--line); }
.cart-item { display: grid; grid-template-columns: 90px 1fr auto; gap: 1.25rem; padding: 1.5rem 0; border-bottom: 1px solid var(--line); align-items: start; }
.cart-item-img { aspect-ratio: 3/4; overflow: hidden; }
.cart-item-img img { width: 100%; height: 100%; object-fit: cover; }
.cart-item-name { font-family: 'Cormorant Garamond', serif; font-size: 1rem; color: var(--blanc); margin-bottom: 0.3rem; }
.cart-item-meta { font-size: 0.65rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); margin-bottom: 0.75rem; }
.qty-row { display: flex; align-items: center; gap: 0.6rem; }
.qty-btn { width: 26px; height: 26px; border: 1px solid var(--gris3); background: none; color: var(--blanc); cursor: pointer; font-size: 1rem; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
.qty-btn:hover { border-color: var(--or); color: var(--or); }
.qty-num { font-size: 0.85rem; min-width: 18px; text-align: center; }
.remove-btn { background: none; border: none; color: var(--muted); cursor: pointer; font-size: 0.6rem; letter-spacing: 0.1em; text-transform: uppercase; font-family: 'Jost', sans-serif; margin-top: 0.6rem; display: block; transition: color 0.2s; }
.remove-btn:hover { color: var(--bordeaux); }
.cart-item-price { font-size: 0.9rem; color: var(--or); white-space: nowrap; }
.cart-summary-panel { background: var(--gris); padding: 2rem; align-self: start; }
.cart-summary-title { font-family: 'Cormorant Garamond', serif; font-size: 1.3rem; color: var(--blanc); margin-bottom: 1.5rem; }
.cart-line { display: flex; justify-content: space-between; font-size: 0.8rem; margin-bottom: 0.75rem; }
.cart-line-label { color: var(--muted); letter-spacing: 0.08em; }
.cart-line-val { color: var(--blanc); }
.cart-total-line { display: flex; justify-content: space-between; align-items: baseline; padding-top: 1rem; margin-top: 1rem; border-top: 1px solid var(--line); }
.cart-total-lbl { font-size: 0.65rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--muted); }
.cart-total-val { font-family: 'Cormorant Garamond', serif; font-size: 2rem; color: var(--or); }
.promo-code-wrap { display: flex; gap: 0; border: 1px solid var(--line); margin-bottom: 1.5rem; }
.promo-code-input { flex: 1; background: none; border: none; outline: none; padding: 0.7rem 0.9rem; color: var(--blanc); font-size: 0.75rem; font-family: 'Jost', sans-serif; }
.promo-code-input::placeholder { color: var(--muted); }
.promo-code-btn { background: var(--gris3); border: none; padding: 0.7rem 1rem; color: var(--muted); font-size: 0.6rem; letter-spacing: 0.12em; text-transform: uppercase; cursor: pointer; font-family: 'Jost', sans-serif; transition: all 0.2s; }
.promo-code-btn:hover { background: var(--or); color: var(--noir); }
.checkout-btn { width: 100%; padding: 1rem; background: var(--or); color: var(--noir); border: none; font-size: 0.65rem; letter-spacing: 0.22em; text-transform: uppercase; cursor: pointer; font-family: 'Jost', sans-serif; font-weight: 500; transition: background 0.2s; margin-top: 1rem; }
.checkout-btn:hover { background: var(--or-clair); }
.secure-note { font-size: 0.6rem; color: var(--muted); text-align: center; margin-top: 1rem; letter-spacing: 0.08em; }
.empty-cart { text-align: center; padding: 6rem 2rem; }
.empty-cart-icon { font-size: 3rem; margin-bottom: 1.5rem; opacity: 0.35; }
.empty-cart-title { font-family: 'Cormorant Garamond', serif; font-size: 2rem; font-weight: 300; color: var(--blanc); margin-bottom: 0.75rem; }
.empty-cart-sub { font-size: 0.85rem; color: var(--muted); margin-bottom: 2rem; }

/* ─── WISHLIST PAGE ─── */
.wishlist-page { padding: 7rem 2.5rem 5rem; }

/* ─── FOOTER ─── */
.footer { padding: 5rem 2.5rem 3rem; border-top: 1px solid var(--line); display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 3rem; }
.footer-logo { font-family: 'Cormorant Garamond', serif; font-size: 1.3rem; color: var(--or); letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 1rem; }
.footer-tagline { font-size: 0.78rem; color: var(--muted); line-height: 1.8; max-width: 240px; }
.footer-socials { display: flex; gap: 1rem; margin-top: 1.5rem; }
.footer-social { font-size: 0.6rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted); cursor: pointer; transition: color 0.2s; }
.footer-social:hover { color: var(--or); }
.footer-col-title { font-size: 0.6rem; letter-spacing: 0.22em; text-transform: uppercase; color: var(--or); margin-bottom: 1.25rem; }
.footer-lnk { display: block; font-size: 0.78rem; color: var(--muted); cursor: pointer; margin-bottom: 0.6rem; transition: color 0.2s; }
.footer-lnk:hover { color: var(--blanc); }
.footer-bottom { display: flex; align-items: center; justify-content: space-between; padding: 1.5rem 2.5rem; border-top: 1px solid var(--line); font-size: 0.6rem; color: var(--muted); letter-spacing: 0.08em; flex-wrap: wrap; gap: 0.5rem; }

/* ─── TOAST ─── */
.toast {
  position: fixed; bottom: 2rem; right: 2rem; z-index: 300;
  background: var(--gris); color: var(--blanc); border: 1px solid var(--line);
  padding: 1rem 1.5rem; font-size: 0.7rem; letter-spacing: 0.1em; text-transform: uppercase;
  display: flex; align-items: center; gap: 0.75rem;
  animation: toastIn 0.3s ease;
}
.toast-icon { font-size: 1rem; }
@keyframes toastIn { from{transform:translateY(12px);opacity:0} to{transform:translateY(0);opacity:1} }

/* ─── QUICK VIEW ─── */
.qv-overlay {
  display: none; position: fixed; inset: 0; z-index: 250;
  background: rgba(10,10,10,0.7); backdrop-filter: blur(6px);
  align-items: center; justify-content: center; padding: 1.5rem;
}
.qv-overlay.open { display: flex; }
.qv-box {
  background: var(--noir2); border: 1px solid var(--line);
  max-width: 720px; width: 100%; display: grid; grid-template-columns: 1fr 1fr; overflow: hidden;
  max-height: 90vh;
}
.qv-img { aspect-ratio: 3/4; overflow: hidden; }
.qv-img img { width: 100%; height: 100%; object-fit: cover; }
.qv-info { padding: 2rem; overflow-y: auto; display: flex; flex-direction: column; gap: 0.75rem; }
.qv-close { background: none; border: none; color: var(--muted); cursor: pointer; font-size: 1.2rem; align-self: flex-end; transition: color 0.2s; }
.qv-close:hover { color: var(--blanc); }
.qv-name { font-family: 'Cormorant Garamond', serif; font-size: 1.5rem; font-weight: 300; color: var(--blanc); line-height: 1.2; }
.qv-price { font-size: 1.15rem; color: var(--or); }
.qv-desc { font-size: 0.78rem; color: var(--muted); line-height: 1.8; }

/* ─── SIZE GUIDE MODAL ─── */
.modal-overlay {
  display: none; position: fixed; inset: 0; z-index: 260; background: rgba(10,10,10,0.8);
  align-items: center; justify-content: center; padding: 1.5rem;
}
.modal-overlay.open { display: flex; }
.modal-box { background: var(--noir2); border: 1px solid var(--line); padding: 2.5rem; max-width: 500px; width: 100%; }
.modal-title { font-family: 'Cormorant Garamond', serif; font-size: 1.5rem; color: var(--blanc); margin-bottom: 1.5rem; }
.size-table { width: 100%; border-collapse: collapse; font-size: 0.78rem; }
.size-table th { font-size: 0.6rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--or); padding: 0.6rem 0.75rem; border-bottom: 1px solid var(--line); text-align: left; }
.size-table td { padding: 0.6rem 0.75rem; color: var(--muted); border-bottom: 1px solid var(--gris); }
.size-table tr:last-child td { border-bottom: none; }
.modal-close-btn { margin-top: 1.5rem; }

/* ─── RESPONSIVE ─── */
@media (max-width: 1024px) {
  .prod-grid { grid-template-columns: repeat(3, 1fr); }
  .cat-grid { grid-template-columns: repeat(2, 1fr); }
  .footer { grid-template-columns: 1fr 1fr; gap: 2rem; }
  .prod-page-grid { grid-template-columns: 1fr 1fr; gap: 3rem; }
  .cart-grid { grid-template-columns: 1fr; }
  .values-strip { grid-template-columns: repeat(2, 1fr); }
  .value-item:nth-child(2) { border-right: none; }
  .value-item:nth-child(3) { border-top: 1px solid var(--line); }
  .value-item:nth-child(4) { border-top: 1px solid var(--line); }
}
@media (max-width: 768px) {
  .nav { padding: 0 1.25rem; }
  .nav-center { display: none; }
  .hamburger { display: flex; }
  .prod-grid { grid-template-columns: repeat(2, 1fr); gap: 1.25rem 0.75rem; }
  .cat-grid { grid-template-columns: repeat(2, 1fr); }
  .section { padding: 4rem 1.25rem; }
  .section-sm { padding: 2.5rem 1.25rem; }
  .divider { margin: 0 1.25rem; }
  .hero-content { padding: 0 1.5rem; bottom: 8vh; }
  .hero-title { font-size: clamp(3rem, 11vw, 5rem); }
  .hero-dots { right: 1.5rem; }
  .hero-scroll-hint { left: 1.5rem; }
  .lookbook-strip { padding: 0 1.25rem; }
  .lookbook-item { flex: 0 0 65vw; }
  .values-strip { grid-template-columns: 1fr 1fr; margin: 0 1.25rem; }
  .value-item { padding: 1.5rem; }
  .footer { grid-template-columns: 1fr; padding: 3rem 1.25rem 2rem; }
  .footer-bottom { padding: 1rem 1.25rem; }
  .prod-page-wrap { padding: 5.5rem 1.25rem 4rem; }
  .prod-page-grid { grid-template-columns: 1fr; gap: 2.5rem; }
  .cat-page-wrap, .promo-page-wrap, .wishlist-page { padding: 5.5rem 1.25rem 4rem; }
  .cart-wrap { padding: 5.5rem 1.25rem 4rem; }
  .cart-item { grid-template-columns: 75px 1fr auto; gap: 1rem; }
  .promo-banner-cards { grid-template-columns: 1fr; }
  .promo-banner-card { border-right: none; border-bottom: 1px solid var(--line); }
  .promo-banner-card:last-child { border-bottom: none; }
  .qv-box { grid-template-columns: 1fr; max-height: 85vh; overflow-y: auto; }
  .qv-img { aspect-ratio: 4/3; }
  .newsletter-form { flex-direction: column; }
  .newsletter-btn { padding: 0.85rem; }
  .cat-page-header { flex-direction: column; align-items: flex-start; }
}
@media (max-width: 480px) {
  .prod-grid { grid-template-columns: repeat(2, 1fr); gap: 1rem 0.5rem; }
  .cat-grid { grid-template-columns: repeat(2, 1fr); gap: 1px; }
  .values-strip { grid-template-columns: 1fr; }
  .value-item { border-right: none !important; border-top: 1px solid var(--line); }
  .value-item:first-child { border-top: none; }
  .hero-title { font-size: clamp(2.8rem, 13vw, 4rem); }
}
`;

/* ─── COMPONENTS ─── */
function Eyebrow({ children }) {
  return <p className="eyebrow"><span>{children}</span></p>;
}

function ProductCard({ product, onNavigate, wishlist, onToggleWish, onAddToCart, onQuickView }) {
  const isWished = wishlist.includes(product.id);
  return (
    <div className="prod-card">
      <div className="prod-img-wrap" onClick={() => onNavigate("product", product.id)}>
        <img className="prod-img-main" src={product.image} alt={product.name} loading="lazy" />
        <img className="prod-img-hover" src={product.hoverImage} alt={product.name} loading="lazy" />
        <div className="prod-badge-wrap">
          {product.promo && <span className="prod-badge promo">{product.promoLabel}</span>}
          {product.new && <span className="prod-badge new">Nouveau</span>}
        </div>
        <div className="prod-actions">
          <button className={`prod-action-btn${isWished ? " active" : ""}`} title="Wishlist" onClick={e => { e.stopPropagation(); onToggleWish(product.id); }}>♡</button>
          <button className="prod-action-btn" title="Aperçu rapide" onClick={e => { e.stopPropagation(); onQuickView(product); }}>⊙</button>
        </div>
        <div className="quick-add-bar" onClick={e => e.stopPropagation()}>
          {product.sizes.map(s => (
            <button key={s} className="qa-size-btn" onClick={() => { onAddToCart(product, s); }}>{s}</button>
          ))}
        </div>
      </div>
      <div className="prod-cat">{product.category}</div>
      <div className="prod-name" onClick={() => onNavigate("product", product.id)}>{product.name}</div>
      <div className="prod-prices">
        <span className="prod-price">{product.price} €</span>
        {product.originalPrice && <span className="prod-original">{product.originalPrice} €</span>}
      </div>
    </div>
  );
}

function HomePage({ onNavigate, wishlist, onToggleWish, onAddToCart, onQuickView }) {
  const [slide, setSlide] = useState(0);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const promoFeatured = PRODUCTS.filter(p => p.promo).slice(0, 4);
  const newIn = PRODUCTS.filter(p => p.new).slice(0, 4);

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % HERO_SLIDES.length), 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        {HERO_SLIDES.map((sl, i) => (
          <div key={i} className={`hero-slide${slide === i ? " active" : ""}`}>
            <div className="hero-bg" style={{ backgroundImage: `url('${sl.image}')` }} />
            <div className="hero-overlay" />
          </div>
        ))}
        <div className="hero-content">
          <p className="hero-eyebrow">{HERO_SLIDES[slide].eyebrow}</p>
          <h1 className="hero-title serif">{HERO_SLIDES[slide].title}<br /><em>{HERO_SLIDES[slide].titleEm}</em></h1>
          <p className="hero-sub">{HERO_SLIDES[slide].sub}</p>
          <button className="btn-outline" onClick={() => onNavigate("category", HERO_SLIDES[slide].nav)}>
            {HERO_SLIDES[slide].cta} <span>→</span>
          </button>
        </div>
        <div className="hero-dots">
          {HERO_SLIDES.map((_, i) => (
            <button key={i} className={`hero-dot${slide === i ? " active" : ""}`} onClick={() => setSlide(i)} />
          ))}
        </div>
        <div className="hero-scroll-hint">
          <span className="hero-scroll-line" /> Défiler
        </div>
      </section>

      {/* TICKER */}
      <div className="ticker-wrap">
        <div className="ticker-track">
          {[...Array(2)].map((_, j) => (
            <span key={j}>
              <span>Livraison Offerte dès 150 €</span>
              <span>·</span>
              <span>Retour Gratuit <strong>30 jours</strong></span>
              <span>·</span>
              <span>Jusqu'à <strong>−30%</strong> sur une sélection</span>
              <span>·</span>
              <span>Matières Nobles, Coupes Intemporelles</span>
              <span>·</span>
              <span>Saison Automne <strong>2025</strong></span>
              <span>·</span>
            </span>
          ))}
        </div>
      </div>

      {/* CATEGORIES */}
      <section className="section">
        <Eyebrow>Explorer</Eyebrow>
        <h2 className="section-h2 serif">Nos <em>Univers</em></h2>
        <div className="cat-grid">
          {CATEGORIES.map(cat => (
            <div key={cat.slug} className="cat-card" onClick={() => onNavigate("category", cat.slug)}>
              <img src={cat.image} alt={cat.label} loading="lazy" />
              <div className="cat-overlay">
                <div className="cat-count">{cat.count} pièces</div>
                <div className="cat-label serif">{cat.label}</div>
                <div className="cat-sub">Voir la sélection →</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* VALUES */}
      <div className="values-strip">
        {[
          { icon: "✦", title: "Matières Nobles", sub: "Cachemire, soie, laine mérinos. Chaque pièce est une promesse." },
          { icon: "◈", title: "Livraison Offerte", sub: "À partir de 150 € d'achat, livraison express gratuite." },
          { icon: "◇", title: "Retour 30 jours", sub: "Satisfait ou remboursé, sans question posée." },
          { icon: "❋", title: "Savoir-faire Artisan", sub: "Nos ateliers partenaires comptent parmi les meilleurs d'Europe." },
        ].map((v, i) => (
          <div key={i} className="value-item">
            <div className="value-icon" style={{ color: "var(--or)" }}>{v.icon}</div>
            <div className="value-title serif">{v.title}</div>
            <div className="value-sub">{v.sub}</div>
          </div>
        ))}
      </div>

      {/* FEATURED */}
      <section className="section">
        <Eyebrow>Essentiels</Eyebrow>
        <h2 className="section-h2 serif">Pièces de la <em>Saison</em></h2>
        <div className="prod-grid">
          {PRODUCTS.slice(0, 8).map(p => (
            <ProductCard key={p.id} product={p} onNavigate={onNavigate} wishlist={wishlist} onToggleWish={onToggleWish} onAddToCart={onAddToCart} onQuickView={onQuickView} />
          ))}
        </div>
      </section>

      <hr className="divider" />

      {/* LOOKBOOK */}
      <section className="section-sm">
        <div style={{ padding: "0 2.5rem 1.5rem" }}>
          <Eyebrow>Inspiration</Eyebrow>
          <h2 className="section-h2 serif">Le <em>Lookbook</em></h2>
        </div>
        <div className="lookbook-strip">
          {LOOKBOOK.map(item => (
            <div key={item.id} className="lookbook-item">
              <img src={item.image} alt={item.label} loading="lazy" />
              <div className="lookbook-item-label">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      <hr className="divider" />

      {/* PROMOS */}
      <section className="section">
        <Eyebrow>Offres Exceptionnelles</Eyebrow>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", marginBottom: "2.5rem" }}>
          <h2 className="section-h2 serif">En <em>Solde</em></h2>
          <button className="btn-ghost" onClick={() => onNavigate("promotions")}>Voir tout →</button>
        </div>
        <div className="prod-grid">
          {promoFeatured.map(p => (
            <ProductCard key={p.id} product={p} onNavigate={onNavigate} wishlist={wishlist} onToggleWish={onToggleWish} onAddToCart={onAddToCart} onQuickView={onQuickView} />
          ))}
        </div>
      </section>

      {/* NEW IN */}
      {newIn.length > 0 && (
        <>
          <hr className="divider" />
          <section className="section">
            <Eyebrow>Arrivages</Eyebrow>
            <h2 className="section-h2 serif">Nouveaux <em>Arrivages</em></h2>
            <div className="prod-grid">
              {newIn.map(p => (
                <ProductCard key={p.id} product={p} onNavigate={onNavigate} wishlist={wishlist} onToggleWish={onToggleWish} onAddToCart={onAddToCart} onQuickView={onQuickView} />
              ))}
            </div>
          </section>
        </>
      )}

      {/* NEWSLETTER */}
      <section className="newsletter-section" style={{ position: "relative", zIndex: 1 }}>
        <Eyebrow>Restez Informé</Eyebrow>
        <h2 className="section-h2 serif" style={{ marginTop: "0.5rem" }}>La <em>Lettre Lumière</em></h2>
        <p style={{ fontSize: "0.82rem", color: "var(--muted)", marginTop: "0.75rem", lineHeight: 1.7 }}>
          Accédez en avant-première aux nouvelles collections, ventes privées, et inspirations de saison.
        </p>
        {subscribed ? (
          <p style={{ color: "var(--or)", fontSize: "0.8rem", marginTop: "2rem", letterSpacing: "0.1em" }}>✦ Bienvenue dans la maison.</p>
        ) : (
          <div className="newsletter-form">
            <input className="newsletter-input" placeholder="votre@email.com" value={email} onChange={e => setEmail(e.target.value)} />
            <button className="newsletter-btn" onClick={() => { if (email.includes("@")) setSubscribed(true); }}>S'abonner</button>
          </div>
        )}
      </section>

      <Footer onNavigate={onNavigate} />
    </>
  );
}

function Footer({ onNavigate }) {
  return (
    <>
      <footer className="footer">
        <div>
          <div className="footer-logo">Maison Lumière</div>
          <p className="footer-tagline">Une maison fondée sur l'idée que la beauté naît de la simplicité. Des matières nobles, des coupes intemporelles.</p>
          <div className="footer-socials">
            {["Instagram", "Pinterest", "Facebook"].map(s => <span key={s} className="footer-social">{s}</span>)}
          </div>
        </div>
        <div>
          <div className="footer-col-title">Collections</div>
          {CATEGORIES.map(c => <span key={c.slug} className="footer-lnk" onClick={() => onNavigate("category", c.slug)}>{c.label}</span>)}
          <span className="footer-lnk" onClick={() => onNavigate("promotions")}>Promotions</span>
        </div>
        <div>
          <div className="footer-col-title">Information</div>
          {["Livraison & Retours", "Guide des Tailles", "Entretien des Pièces", "À Propos de Nous", "Contact"].map(l => <span key={l} className="footer-lnk">{l}</span>)}
        </div>
        <div>
          <div className="footer-col-title">Paiement</div>
          <p style={{ fontSize: "0.75rem", color: "var(--muted)", lineHeight: 1.8 }}>Visa · Mastercard<br />American Express<br />PayPal · Virement<br /></p>
          <p style={{ fontSize: "0.65rem", color: "var(--muted)", marginTop: "1rem", lineHeight: 1.7 }}>Paiement 100% sécurisé.<br />Données chiffrées SSL.</p>
        </div>
      </footer>
      <div className="footer-bottom">
        <span>© 2025 Maison Lumière · Tous droits réservés</span>
        <span>Politique de confidentialité · CGV</span>
      </div>
    </>
  );
}

function CategoryPage({ slug, onNavigate, onAddToCart, wishlist, onToggleWish, onQuickView }) {
  const cat = CATEGORIES.find(c => c.slug === slug);
  const allProducts = PRODUCTS.filter(p => p.category === slug);
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("default");

  let products = filter === "promo" ? allProducts.filter(p => p.promo) : filter === "new" ? allProducts.filter(p => p.new) : allProducts;
  if (sort === "asc") products = [...products].sort((a, b) => a.price - b.price);
  if (sort === "desc") products = [...products].sort((a, b) => b.price - a.price);

  return (
    <div className="cat-page-wrap">
      <div className="cat-page-header">
        <div>
          <button className="btn-ghost" onClick={() => onNavigate("home")} style={{ marginBottom: "0.75rem" }}>← Accueil</button>
          <Eyebrow>{cat?.label}</Eyebrow>
          <h1 className="section-h2 serif" style={{ marginTop: "0.5rem" }}>Collection <em>{cat?.label}</em></h1>
          <p style={{ color: "var(--muted)", fontSize: "0.75rem", marginTop: "0.4rem" }}>{products.length} pièces</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", alignItems: "flex-end" }}>
          <div className="filter-bar">
            {[["all","Tout"], ["promo","Promotions"], ["new","Nouveautés"]].map(([v, l]) => (
              <button key={v} className={`filter-btn${filter === v ? " active" : ""}`} onClick={() => setFilter(v)}>{l}</button>
            ))}
          </div>
          <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
            <option value="default">Trier par : Défaut</option>
            <option value="asc">Prix croissant</option>
            <option value="desc">Prix décroissant</option>
          </select>
        </div>
      </div>
      <div className="prod-grid">
        {products.map(p => (
          <ProductCard key={p.id} product={p} onNavigate={onNavigate} wishlist={wishlist} onToggleWish={onToggleWish} onAddToCart={onAddToCart} onQuickView={onQuickView} />
        ))}
      </div>
      <Footer onNavigate={onNavigate} />
    </div>
  );
}

function ProductPage({ productId, onNavigate, onAddToCart, wishlist, onToggleWish }) {
  const product = PRODUCTS.find(p => p.id === productId);
  const [selectedSize, setSelectedSize] = useState(null);
  const [added, setAdded] = useState(false);
  const [activeThumb, setActiveThumb] = useState(0);
  const [openAccordion, setOpenAccordion] = useState(null);
  const [sizeGuide, setSizeGuide] = useState(false);

  if (!product) return null;
  const isWished = wishlist.includes(product.id);
  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const thumbImages = [product.image, product.hoverImage];
  const currentImg = thumbImages[activeThumb] || product.image;

  const handleAdd = () => {
    if (!selectedSize) return;
    onAddToCart(product, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const accordions = [
    { id: "desc", label: "Description", body: product.desc },
    { id: "mat", label: "Matières & Entretien", body: "100% fibres naturelles sélectionnées. Lavage à froid recommandé (30°C). Ne pas essorer. Séchage à plat. Repassage à basse température avec pattemouille." },
    { id: "liv", label: "Livraison & Retours", body: "Livraison offerte dès 150 € d'achat. Délai : 2–4 jours ouvrés en France métropolitaine. Retour gratuit sous 30 jours, en boutique ou par colis prépayé." },
  ];

  return (
    <>
      <div className="prod-page-wrap">
        <div className="prod-page-grid">
          {/* Gallery */}
          <div className="prod-gallery">
            <div className="prod-gallery-main">
              <img src={currentImg} alt={product.name} key={currentImg} />
            </div>
            <div className="prod-gallery-thumbs">
              {thumbImages.map((img, i) => (
                <div key={i} className={`prod-gallery-thumb${activeThumb === i ? " active" : ""}`} onClick={() => setActiveThumb(i)}>
                  <img src={img} alt="" />
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="prod-info-panel">
            <button className="back-btn" onClick={() => onNavigate("category", product.category)}>
              ← {CATEGORIES.find(c => c.slug === product.category)?.label}
            </button>
            {product.promo && <span className="prod-badge promo" style={{ marginBottom: "0.75rem", display: "inline-block" }}>{product.promoLabel}</span>}
            {product.new && <span className="prod-badge new" style={{ marginBottom: "0.75rem", marginLeft: "0.4rem", display: "inline-block" }}>Nouveau</span>}
            <h1 className="prod-info-name">{product.name}</h1>
            <div style={{ marginBottom: "1.25rem" }}>
              <span className="prod-info-price">{product.price} €</span>
              {product.originalPrice && <span className="prod-info-original">{product.originalPrice} €</span>}
            </div>

            <div className="size-row-label">
              <span>Sélectionner une taille</span>
              <span className="size-guide-link" onClick={() => setSizeGuide(true)}>Guide des tailles →</span>
            </div>
            <div className="size-grid-wrap">
              {product.sizes.map(s => (
                <button key={s} className={`size-btn${selectedSize === s ? " sel" : ""}`} onClick={() => setSelectedSize(s)}>{s}</button>
              ))}
            </div>

            <button className="add-to-cart-btn" onClick={handleAdd} disabled={!selectedSize}>
              {added ? "✓ Ajouté" : selectedSize ? "Ajouter au Panier" : "Choisir une taille"}
            </button>
            <button className={`wishlist-btn-full${isWished ? " active" : ""}`} onClick={() => onToggleWish(product.id)}>
              {isWished ? "♥" : "♡"} {isWished ? "Dans ma wishlist" : "Ajouter à la wishlist"}
            </button>

            <div className="prod-perks">
              <div className="prod-perk"><span className="prod-perk-icon">⟡</span> Livraison offerte dès 150 €</div>
              <div className="prod-perk"><span className="prod-perk-icon">↩</span> Retour gratuit sous 30 jours</div>
              <div className="prod-perk"><span className="prod-perk-icon">✦</span> Paiement sécurisé SSL</div>
              <div className="prod-perk"><span className="prod-perk-icon">◈</span> Fabriqué en Europe</div>
            </div>

            <div className="prod-accordion">
              {accordions.map(a => (
                <div key={a.id} className="accordion-item">
                  <button className="accordion-header" onClick={() => setOpenAccordion(openAccordion === a.id ? null : a.id)}>
                    {a.label} <span>{openAccordion === a.id ? "−" : "+"}</span>
                  </button>
                  <div className={`accordion-body${openAccordion === a.id ? " open" : ""}`}>{a.body}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="section">
            <Eyebrow>Dans la même catégorie</Eyebrow>
            <h2 className="section-h2 serif">Vous aimerez <em>aussi</em></h2>
            <div className="prod-grid">
              {related.map(p => (
                <ProductCard key={p.id} product={p} onNavigate={onNavigate} wishlist={wishlist} onToggleWish={onToggleWish} onAddToCart={onAddToCart} onQuickView={() => {}} />
              ))}
            </div>
          </section>
        )}
        <Footer onNavigate={onNavigate} />
      </div>

      {/* Size Guide Modal */}
      <div className={`modal-overlay${sizeGuide ? " open" : ""}`} onClick={() => setSizeGuide(false)}>
        <div className="modal-box" onClick={e => e.stopPropagation()}>
          <div className="modal-title serif">Guide des Tailles</div>
          <table className="size-table">
            <thead><tr><th>Taille</th><th>Poitrine (cm)</th><th>Taille (cm)</th><th>Hanches (cm)</th></tr></thead>
            <tbody>
              {[["XS","82–85","62–65","88–91"],["S","86–89","66–69","92–95"],["M","90–93","70–73","96–99"],["L","94–97","74–77","100–103"],["XL","98–101","78–81","104–107"]].map(row => (
                <tr key={row[0]}>{row.map((cell, i) => <td key={i}>{cell}</td>)}</tr>
              ))}
            </tbody>
          </table>
          <button className="btn-outline modal-close-btn" onClick={() => setSizeGuide(false)}>Fermer</button>
        </div>
      </div>
    </>
  );
}

function PromosPage({ onNavigate, onAddToCart, wishlist, onToggleWish, onQuickView }) {
  const promos = PRODUCTS.filter(p => p.promo);
  return (
    <div className="promo-page-wrap">
      <button className="btn-ghost" onClick={() => onNavigate("home")} style={{ marginBottom: "1.5rem" }}>← Accueil</button>
      <Eyebrow>Offres en cours</Eyebrow>
      <h1 className="section-h2 serif" style={{ marginBottom: "0.5rem" }}>Ventes <em>Privées</em></h1>
      <p style={{ color: "var(--muted)", fontSize: "0.8rem", marginBottom: "2.5rem" }}>{promos.length} pièces soigneusement sélectionnées · Jusqu'à −30%</p>

      <div className="promo-banner-cards">
        {[["−30%","Jusqu'à −30% sur une sélection"], ["≥ 150 €","Livraison offerte"], ["30 j.","Retour gratuit"]].map(([v, l]) => (
          <div key={l} className="promo-banner-card">
            <div className="promo-banner-val serif">{v}</div>
            <div className="promo-banner-lbl">{l}</div>
          </div>
        ))}
      </div>

      <div className="prod-grid">
        {promos.map(p => (
          <ProductCard key={p.id} product={p} onNavigate={onNavigate} wishlist={wishlist} onToggleWish={onToggleWish} onAddToCart={onAddToCart} onQuickView={onQuickView} />
        ))}
      </div>
      <Footer onNavigate={onNavigate} />
    </div>
  );
}

function WishlistPage({ onNavigate, wishlist, onToggleWish, onAddToCart, onQuickView }) {
  const items = PRODUCTS.filter(p => wishlist.includes(p.id));
  return (
    <div className="wishlist-page">
      <button className="btn-ghost" onClick={() => onNavigate("home")} style={{ marginBottom: "1.5rem" }}>← Accueil</button>
      <Eyebrow>Mes Favoris</Eyebrow>
      <h1 className="section-h2 serif" style={{ marginBottom: "2rem" }}>Ma <em>Wishlist</em></h1>
      {items.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">♡</div>
          <div className="empty-cart-title serif">Votre wishlist est vide</div>
          <p className="empty-cart-sub">Ajoutez des pièces à votre wishlist en cliquant sur ♡</p>
          <button className="btn-outline" onClick={() => onNavigate("home")}>Explorer les collections</button>
        </div>
      ) : (
        <div className="prod-grid">
          {items.map(p => (
            <ProductCard key={p.id} product={p} onNavigate={onNavigate} wishlist={wishlist} onToggleWish={onToggleWish} onAddToCart={onAddToCart} onQuickView={onQuickView} />
          ))}
        </div>
      )}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}

function CartPage({ cart, onNavigate, onUpdateQty, onRemove }) {
  const total = cart.reduce((s, i) => s + i.product.price * i.qty, 0);
  const livraison = total >= 150 ? 0 : 9.90;
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);

  const applyPromo = () => {
    if (promoCode.toUpperCase() === "LUMIERE10") setDiscount(0.1);
    else setDiscount(0);
  };

  if (cart.length === 0) return (
    <div className="cart-wrap">
      <div className="empty-cart">
        <div className="empty-cart-icon">◈</div>
        <div className="empty-cart-title serif">Votre panier est vide</div>
        <p className="empty-cart-sub">Découvrez nos collections et ajoutez vos pièces préférées.</p>
        <button className="btn-outline" onClick={() => onNavigate("home")}>Continuer les achats</button>
      </div>
    </div>
  );

  const discountAmt = total * discount;
  const finalTotal = (total - discountAmt + livraison);

  return (
    <div className="cart-wrap">
      <Eyebrow>Mon Panier</Eyebrow>
      <h1 className="section-h2 serif" style={{ marginBottom: "2rem" }}>{cart.length} {cart.length === 1 ? "article" : "articles"}</h1>
      <div className="cart-grid">
        <div>
          <div className="cart-items">
            {cart.map((item, i) => (
              <div key={i} className="cart-item">
                <div className="cart-item-img" onClick={() => onNavigate("product", item.product.id)} style={{ cursor: "pointer" }}>
                  <img src={item.product.image} alt={item.product.name} />
                </div>
                <div>
                  <div className="cart-item-name">{item.product.name}</div>
                  <div className="cart-item-meta">Taille : {item.size}</div>
                  <div className="qty-row">
                    <button className="qty-btn" onClick={() => onUpdateQty(i, item.qty - 1)}>−</button>
                    <span className="qty-num">{item.qty}</span>
                    <button className="qty-btn" onClick={() => onUpdateQty(i, item.qty + 1)}>+</button>
                  </div>
                  <button className="remove-btn" onClick={() => onRemove(i)}>Supprimer</button>
                </div>
                <div className="cart-item-price">{(item.product.price * item.qty).toFixed(2)} €</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="cart-summary-panel">
            <div className="cart-summary-title serif">Récapitulatif</div>
            <div className="cart-line"><span className="cart-line-label">Sous-total</span><span className="cart-line-val">{total.toFixed(2)} €</span></div>
            {discount > 0 && <div className="cart-line"><span className="cart-line-label">Réduction (LUMIERE10)</span><span style={{ color: "var(--or)" }}>−{discountAmt.toFixed(2)} €</span></div>}
            <div className="cart-line">
              <span className="cart-line-label">Livraison</span>
              <span style={{ color: livraison === 0 ? "var(--or)" : "var(--blanc)" }}>{livraison === 0 ? "Offerte" : `${livraison.toFixed(2)} €`}</span>
            </div>
            {livraison > 0 && <p style={{ fontSize: "0.65rem", color: "var(--muted)", marginBottom: "1rem" }}>Plus que {(150 - total).toFixed(2)} € pour la livraison offerte</p>}
            <div className="cart-total-line">
              <span className="cart-total-lbl">Total</span>
              <span className="cart-total-val serif">{finalTotal.toFixed(2)} €</span>
            </div>

            <div style={{ marginTop: "1.5rem", marginBottom: "0.5rem", fontSize: "0.6rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)" }}>Code promo</div>
            <div className="promo-code-wrap">
              <input className="promo-code-input" placeholder="LUMIERE10" value={promoCode} onChange={e => setPromoCode(e.target.value)} />
              <button className="promo-code-btn" onClick={applyPromo}>Appliquer</button>
            </div>

            <button className="checkout-btn">Finaliser la Commande →</button>
            <p className="secure-note">🔒 Paiement 100% sécurisé · SSL</p>
          </div>
        </div>
      </div>
      <Footer onNavigate={onNavigate} />
    </div>
  );
}

/* ─── ROOT APP ─── */
export default function App() {
  const [page, setPage] = useState({ view: "home", param: null });
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [toast, setToast] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQ, setSearchQ] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [qvSelectedSize, setQvSelectedSize] = useState(null);
  const searchRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  useEffect(() => {
    document.body.style.overflow = (menuOpen || searchOpen || quickViewProduct) ? "hidden" : "";
  }, [menuOpen, searchOpen, quickViewProduct]);

  const navigate = useCallback((view, param = null) => {
    setPage({ view, param });
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const showToast = useCallback((msg, icon = "✦") => {
    setToast({ msg, icon });
    setTimeout(() => setToast(null), 2800);
  }, []);

  const addToCart = useCallback((product, size) => {
    setCart(prev => {
      const idx = prev.findIndex(i => i.product.id === product.id && i.size === size);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [...prev, { product, size, qty: 1 }];
    });
    showToast(`${product.name} ajouté`, "◈");
  }, [showToast]);

  const toggleWish = useCallback((id) => {
    setWishlist(prev => {
      if (prev.includes(id)) { showToast("Retiré de la wishlist", "♡"); return prev.filter(x => x !== id); }
      showToast("Ajouté à la wishlist", "♥"); return [...prev, id];
    });
  }, [showToast]);

  const updateQty = useCallback((index, qty) => {
    if (qty <= 0) setCart(prev => prev.filter((_, i) => i !== index));
    else setCart(prev => prev.map((item, i) => i === index ? { ...item, qty } : item));
  }, []);

  const removeItem = useCallback((index) => { setCart(prev => prev.filter((_, i) => i !== index)); }, []);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const searchResults = searchQ.length >= 2 ? PRODUCTS.filter(p => p.name.toLowerCase().includes(searchQ.toLowerCase()) || p.category.toLowerCase().includes(searchQ.toLowerCase())).slice(0, 5) : [];

  const handleQuickView = (product) => { setQuickViewProduct(product); setQvSelectedSize(null); };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {/* ─── NAV ─── */}
      <nav className={`nav${scrolled ? " scrolled" : ""}`}>
        <div className="nav-logo" onClick={() => navigate("home")}>
          <span className="nav-logo-dot" /> Maison Lumière
        </div>
        <div className="nav-center">
          {CATEGORIES.map(c => (
            <button key={c.slug} className={`nav-link${page.view === "category" && page.param === c.slug ? " active" : ""}`} onClick={() => navigate("category", c.slug)}>{c.label}</button>
          ))}
          <button className={`nav-link${page.view === "promotions" ? " active" : ""}`} onClick={() => navigate("promotions")}>Promotions</button>
        </div>
        <div className="nav-right">
          <button className="nav-icon-btn" onClick={() => setSearchOpen(true)} title="Rechercher">🔍</button>
          <button className={`nav-icon-btn${page.view === "wishlist" ? " active" : ""}`} onClick={() => navigate("wishlist")} title="Wishlist" style={{ position: "relative" }}>
            ♡{wishlist.length > 0 && <span className="nav-badge">{wishlist.length}</span>}
          </button>
          <button className="nav-icon-btn" onClick={() => navigate("cart")} style={{ position: "relative" }}>
            Panier {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
          </button>
          <button className={`hamburger${menuOpen ? " open" : ""}`} onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* ─── MOBILE MENU ─── */}
      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        {CATEGORIES.map(c => (
          <button key={c.slug} className="mobile-menu-link" onClick={() => navigate("category", c.slug)}>
            {c.label} <span style={{ fontSize: "1rem", color: "var(--or)" }}>→</span>
          </button>
        ))}
        <button className="mobile-menu-link" onClick={() => navigate("promotions")}>
          Promotions <span style={{ fontSize: "1rem", color: "var(--or)" }}>→</span>
        </button>
        <div className="mobile-menu-sub">
          {["Wishlist", "Mon Panier"].map(l => (
            <button key={l} className="mobile-sub-link" onClick={() => navigate(l === "Wishlist" ? "wishlist" : "cart")}>{l}</button>
          ))}
        </div>
      </div>

      {/* ─── SEARCH OVERLAY ─── */}
      <div className={`search-overlay${searchOpen ? " open" : ""}`}>
        <div className="search-inner">
          <div className="search-input-wrap">
            <input ref={searchRef} className="search-input" placeholder="Rechercher une pièce…" value={searchQ} onChange={e => setSearchQ(e.target.value)} />
            <button className="search-close" onClick={() => { setSearchOpen(false); setSearchQ(""); }}>✕</button>
          </div>
          {searchResults.length > 0 ? (
            <div className="search-results">
              {searchResults.map(p => (
                <div key={p.id} className="search-result-item" onClick={() => { navigate("product", p.id); setSearchOpen(false); setSearchQ(""); }}>
                  <img className="search-result-img" src={p.image} alt={p.name} />
                  <div>
                    <div className="search-result-name">{p.name}</div>
                    <div className="search-result-price">{p.price} €</div>
                  </div>
                </div>
              ))}
            </div>
          ) : searchQ.length >= 2 ? (
            <p className="search-hint">Aucun résultat pour « {searchQ} »</p>
          ) : (
            <p className="search-hint">Commencez à taper pour rechercher…</p>
          )}
        </div>
      </div>

      {/* ─── QUICK VIEW ─── */}
      <div className={`qv-overlay${quickViewProduct ? " open" : ""}`} onClick={() => setQuickViewProduct(null)}>
        {quickViewProduct && (
          <div className="qv-box" onClick={e => e.stopPropagation()}>
            <div className="qv-img"><img src={quickViewProduct.image} alt={quickViewProduct.name} /></div>
            <div className="qv-info">
              <button className="qv-close" onClick={() => setQuickViewProduct(null)}>✕</button>
              <div className="qv-name serif">{quickViewProduct.name}</div>
              <div className="qv-price">{quickViewProduct.price} € {quickViewProduct.originalPrice && <span style={{ fontSize: "0.8rem", color: "var(--muted)", textDecoration: "line-through", marginLeft: "0.5rem" }}>{quickViewProduct.originalPrice} €</span>}</div>
              <div className="qv-desc">{quickViewProduct.desc}</div>
              <div style={{ fontSize: "0.6rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)", marginTop: "0.5rem" }}>Taille</div>
              <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                {quickViewProduct.sizes.map(s => (
                  <button key={s} className={`size-btn${qvSelectedSize === s ? " sel" : ""}`} onClick={() => setQvSelectedSize(s)}>{s}</button>
                ))}
              </div>
              <button className="add-to-cart-btn" disabled={!qvSelectedSize} style={{ marginTop: "0.5rem" }} onClick={() => { if (qvSelectedSize) { addToCart(quickViewProduct, qvSelectedSize); setQuickViewProduct(null); setQvSelectedSize(null); } }}>
                {qvSelectedSize ? "Ajouter au Panier" : "Choisir une taille"}
              </button>
              <button className="btn-ghost" onClick={() => { navigate("product", quickViewProduct.id); setQuickViewProduct(null); }}>Voir la fiche produit →</button>
            </div>
          </div>
        )}
      </div>

      {/* ─── MAIN ─── */}
      <main style={{ minHeight: "100vh" }}>
        {page.view === "home" && <HomePage onNavigate={navigate} wishlist={wishlist} onToggleWish={toggleWish} onAddToCart={addToCart} onQuickView={handleQuickView} />}
        {page.view === "category" && <CategoryPage slug={page.param} onNavigate={navigate} onAddToCart={addToCart} wishlist={wishlist} onToggleWish={toggleWish} onQuickView={handleQuickView} />}
        {page.view === "product" && <ProductPage productId={page.param} onNavigate={navigate} onAddToCart={addToCart} wishlist={wishlist} onToggleWish={toggleWish} />}
        {page.view === "promotions" && <PromosPage onNavigate={navigate} onAddToCart={addToCart} wishlist={wishlist} onToggleWish={toggleWish} onQuickView={handleQuickView} />}
        {page.view === "cart" && <CartPage cart={cart} onNavigate={navigate} onUpdateQty={updateQty} onRemove={removeItem} />}
        {page.view === "wishlist" && <WishlistPage onNavigate={navigate} wishlist={wishlist} onToggleWish={toggleWish} onAddToCart={addToCart} onQuickView={handleQuickView} />}
      </main>

      {/* ─── TOAST ─── */}
      {toast && (
        <div className="toast">
          <span className="toast-icon">{toast.icon}</span>
          {toast.msg}
        </div>
      )}
    </>
  );
}