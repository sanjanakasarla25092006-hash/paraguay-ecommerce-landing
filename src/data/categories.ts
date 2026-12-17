export interface CategoryItem {
  id: string;
  slug: string;
  code: string;
  image: string;
  href: string;
  es: {
    name: string;
    description: string;
    alt: string;
  };
  en: {
    name: string;
    description: string;
    alt: string;
  };
}

export const PRODUCT_CATEGORIES: CategoryItem[] = [
  {
    id: "hand-tools",
    slug: "herramientas-manuales",
    code: "CAT-01",
    image: "/images/cat-hand-tools.jpg",
    href: "/catalogo?categoria=herramientas-manuales",
    es: {
      name: "Herramientas manuales",
      description: "Llaves, destornilladores, pinzas y herramientas de ajuste para taller y obra.",
      alt: "Selección de llaves combinadas, pinzas y destornilladores profesionales sobre mesa técnica",
    },
    en: {
      name: "Hand tools",
      description: "Wrenches, screwdrivers, pliers, and precision tools for workshop and jobsite use.",
      alt: "Selection of chrome-vanadium wrenches, insulated pliers, and screwdrivers on a workbench",
    },
  },
  {
    id: "power-tools",
    slug: "herramientas-electricas",
    code: "CAT-02",
    image: "/images/cat-power-tools.jpg",
    href: "/catalogo?categoria=herramientas-electricas",
    es: {
      name: "Herramientas eléctricas",
      description: "Taladros, amoladoras y equipos eléctricos e inalámbricos de alto desempeño.",
      alt: "Taladro inalámbrico y amoladora angular de uso industrial sobre superficie limpia",
    },
    en: {
      name: "Power tools",
      description: "Cordless drills, angle grinders, and heavy-duty corded and battery equipment.",
      alt: "Brushless cordless drill and compact angle grinder arranged on a neutral surface",
    },
  },
  {
    id: "hardware",
    slug: "ferreteria",
    code: "CAT-03",
    image: "/images/cat-hardware.jpg",
    href: "/catalogo?categoria=ferreteria",
    es: {
      name: "Ferretería",
      description: "Tornillería, fijaciones, candados, bisagras y herrajes para instalación diaria.",
      alt: "Pernos hexagonales, tuercas de acero inoxidable, candado de bronce y bisagras de ferretería",
    },
    en: {
      name: "Hardware",
      description: "Fasteners, anchors, padlocks, hinges, and everyday installation hardware.",
      alt: "Assorted stainless steel hex bolts, nuts, brass padlock, and hinges on a clean surface",
    },
  },
  {
    id: "construction",
    slug: "construccion",
    code: "CAT-04",
    image: "/images/cat-construction.jpg",
    href: "/catalogo?categoria=construccion",
    es: {
      name: "Construcción",
      description: "Niveles, cintas métricas, elementos de albañilería y equipamiento para obra.",
      alt: "Nivel láser, cuchara de albañil, cinta métrica y casco de seguridad para construcción",
    },
    en: {
      name: "Construction",
      description: "Laser levels, masonry tools, measuring gear, and essential jobsite supplies.",
      alt: "Laser level, stainless masonry trowel, measuring tape, and safety helmet",
    },
  },
  {
    id: "electrical",
    slug: "electricidad",
    code: "CAT-05",
    image: "/images/cat-electrical.jpg",
    href: "/catalogo?categoria=electricidad",
    es: {
      name: "Electricidad",
      description: "Llaves térmicas, conductores, tomacorrientes y accesorios de instalación eléctrica.",
      alt: "Disyuntores modulares, rollo de cable de cobre, toma industrial y pinza aislada",
    },
    en: {
      name: "Electrical",
      description: "Circuit breakers, copper cabling, outlets, and electrical installation supplies.",
      alt: "DIN-rail circuit breakers, copper wire coil, industrial outlet, and insulated pliers",
    },
  },
  {
    id: "plumbing",
    slug: "plomeria",
    code: "CAT-06",
    image: "/images/cat-plumbing.jpg",
    href: "/catalogo?categoria=plomeria",
    es: {
      name: "Plomería",
      description: "Válvulas, conexiones, tuberías y llaves de ajuste para redes hidráulicas.",
      alt: "Válvulas de bronce, conexiones de PVC y llave para caños sobre superficie técnica",
    },
    en: {
      name: "Plumbing",
      description: "Brass valves, PVC/PPR fittings, piping, and wrenches for water installations.",
      alt: "Brass ball valves, grey pipe fittings, PTFE tape, and heavy-duty pipe wrench",
    },
  },
  {
    id: "household",
    slug: "hogar-uso-diario",
    code: "CAT-07",
    image: "/images/cat-household.jpg",
    href: "/catalogo?categoria=hogar-uso-diario",
    es: {
      name: "Hogar y uso diario",
      description: "Escaleras, organizadores, alargadores e iluminación práctica para el día a día.",
      alt: "Escalera plegable de aluminio, carrete alargador, reflector LED y caja organizadora",
    },
    en: {
      name: "Home & everyday use",
      description: "Step ladders, modular storage bins, extension reels, and practical daily utility gear.",
      alt: "Aluminum folding step stool, extension cord reel, LED work light, and storage organizer",
    },
  },
];
