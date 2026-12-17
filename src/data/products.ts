export interface DemoProduct {
  id: string;
  slug: string;
  sku: string;
  categorySlug: string;
  image: string;
  pricePyg: number;
  demoPromoPricePyg: number | null;
  ivaIncluded: boolean;
  isDemo: true;
  href: string;
  es: {
    name: string;
    sellingUnit: string;
    shortSpec: string;
    alt: string;
  };
  en: {
    name: string;
    sellingUnit: string;
    shortSpec: string;
    alt: string;
  };
}

/**
 * CENTRALIZED DEMONSTRATION CATALOGUE
 * Replace entries with approved client catalogue data before production launch.
 * Prices are whole Paraguayan Guaraníes (PYG) and explicitly labelled as sample data.
 */
export const FEATURED_DEMO_PRODUCTS: DemoProduct[] = [
  {
    id: "demo-hammer-drill-20v",
    slug: "taladro-percutor-20v-demo",
    sku: "DEMO-001",
    categorySlug: "herramientas-electricas",
    image: "/images/prod-hammer-drill.jpg",
    pricePyg: 690000,
    demoPromoPricePyg: 620000,
    ivaIncluded: true,
    isDemo: true,
    href: "/catalogo?producto=taladro-percutor-20v-demo",
    es: {
      name: "Taladro Percutor Inalámbrico 20V (Muestra)",
      sellingUnit: "Unidad con batería y cargador",
      shortSpec: "Motor brushless de uso técnico · Mandril metálico 13 mm",
      alt: "Taladro percutor inalámbrico de 20V color grafito y naranja sobre fondo neutro",
    },
    en: {
      name: "20V Brushless Hammer Drill (Sample)",
      sellingUnit: "Unit with battery & charger",
      shortSpec: "Brushless motor · 13 mm keyless metal chuck",
      alt: "20V cordless brushless hammer drill in charcoal and orange on studio background",
    },
  },
  {
    id: "demo-wrench-set-14",
    slug: "juego-llaves-combinadas-14-demo",
    sku: "DEMO-002",
    categorySlug: "herramientas-manuales",
    image: "/images/prod-wrench-set.jpg",
    pricePyg: 245000,
    demoPromoPricePyg: null,
    ivaIncluded: true,
    isDemo: true,
    href: "/catalogo?producto=juego-llaves-combinadas-14-demo",
    es: {
      name: "Juego de Llaves Combinadas 14 Pzas (Muestra)",
      sellingUnit: "Set x 14 unidades (6–22 mm)",
      shortSpec: "Acero cromo-vanadio con estuche organizador enrollable",
      alt: "Juego de 14 llaves combinadas métricas de acero cromo-vanadio en estuche azul marino",
    },
    en: {
      name: "14-Pc Combination Wrench Set (Sample)",
      sellingUnit: "Set of 14 pieces (6–22 mm)",
      shortSpec: "Chrome-vanadium steel with roll-up organizer pouch",
      alt: "14-piece metric chrome-vanadium combination wrench set in navy roll pouch",
    },
  },
  {
    id: "demo-angle-grinder-850",
    slug: "amoladora-angular-850w-demo",
    sku: "DEMO-003",
    categorySlug: "herramientas-electricas",
    image: "/images/prod-angle-grinder.jpg",
    pricePyg: 380000,
    demoPromoPricePyg: null,
    ivaIncluded: true,
    isDemo: true,
    href: "/catalogo?producto=amoladora-angular-850w-demo",
    es: {
      name: 'Amoladora Angular Inalámbrica 20V (Muestra)',
      sellingUnit: "Unidad con batería y guarda",
      shortSpec: "Para discos de 115 mm · Cabezal compacto con mango lateral",
      alt: "Amoladora angular inalámbrica color grafito y naranja con guarda de seguridad",
    },
    en: {
      name: '20V Cordless Angle Grinder (Sample)',
      sellingUnit: "Unit with battery & guard",
      shortSpec: "Fits 115 mm discs · Compact gear housing with side handle",
      alt: "Compact 20V cordless angle grinder in charcoal and orange on studio surface",
    },
  },
  {
    id: "demo-multimeter-truerms",
    slug: "multimetro-digital-industrial-demo",
    sku: "DEMO-004",
    categorySlug: "electricidad",
    image: "/images/prod-multimeter.jpg",
    pricePyg: 295000,
    demoPromoPricePyg: null,
    ivaIncluded: true,
    isDemo: true,
    href: "/catalogo?producto=multimetro-digital-industrial-demo",
    es: {
      name: "Multímetro Digital True-RMS (Muestra)",
      sellingUnit: "Unidad con puntas de prueba",
      shortSpec: "Medición AC/DC, continuidad y resistencia con protector de goma",
      alt: "Multímetro digital industrial con funda protectora azul y naranja y puntas de medición",
    },
    en: {
      name: "True-RMS Digital Multimeter (Sample)",
      sellingUnit: "Unit with test leads",
      shortSpec: "AC/DC voltage, continuity, and resistance with rugged holster",
      alt: "Industrial digital True-RMS multimeter with protective holster and coiled test leads",
    },
  },
  {
    id: "demo-brass-valve-1in",
    slug: "valvula-esfera-bronce-1in-demo",
    sku: "DEMO-005",
    categorySlug: "plomeria",
    image: "/images/prod-brass-valve.jpg",
    pricePyg: 85000,
    demoPromoPricePyg: null,
    ivaIncluded: true,
    isDemo: true,
    href: "/catalogo?producto=valvula-esfera-bronce-1in-demo",
    es: {
      name: 'Válvula de Esfera Bronce 1" (Muestra)',
      sellingUnit: "Unidad roscada BSP 1 pulgada",
      shortSpec: "Cuerpo de bronce reforzado con palanca de cierre rápido",
      alt: "Válvulas esféricas industriales de bronce de una pulgada con palanca",
    },
    en: {
      name: '1" Heavy-Duty Brass Ball Valve (Sample)',
      sellingUnit: "Single unit (1-inch BSP thread)",
      shortSpec: "Machined solid brass body with quarter-turn steel lever",
      alt: "Machined solid brass 1-inch heavy-duty ball valve with orange lever handle",
    },
  },
  {
    id: "demo-laser-level-360",
    slug: "nivel-laser-autonivelante-demo",
    sku: "DEMO-006",
    categorySlug: "construccion",
    image: "/images/prod-laser-level.jpg",
    pricePyg: 495000,
    demoPromoPricePyg: null,
    ivaIncluded: true,
    isDemo: true,
    href: "/catalogo?producto=nivel-laser-autonivelante-demo",
    es: {
      name: "Nivel Láser Autonivelante Luz Verde (Muestra)",
      sellingUnit: "Unidad con base de apoyo",
      shortSpec: "Líneas cruzadas de alta visibilidad para obra, carpintería e instalaciones",
      alt: "Nivel láser autonivelante de haz verde con carcasa reforzada sobre superficie técnica",
    },
    en: {
      name: "Green Cross-Line Laser Level (Sample)",
      sellingUnit: "Single unit with base mount",
      shortSpec: "High-visibility cross-line projection for framing, masonry, and layout",
      alt: "Green cross-line self-leveling laser level on clean concrete studio surface",
    },
  },
];

export function formatPyg(amount: number): string {
  return `Gs. ${new Intl.NumberFormat("es-PY", {
    maximumFractionDigits: 0,
  }).format(amount)}`;
}
