// Jupiter Research Services (JRS) — central content model.
// Source copy is taken from the supplied site-content-and-structure.md.
// Marketing copy has been lightly proofread (spelling/grammar) without changing
// factual meaning. Legal pages, addresses, numbers, domains and claims are
// preserved verbatim in the legal content below and flagged in
// CONTENT_VERIFICATION.md.

export const siteInfo = {
  // Neutral, consistent display name used across site chrome. The legal entity
  // name varies between "LLC" and "Inc" in the source; that discrepancy is left
  // for client verification (see CONTENT_VERIFICATION.md) and legal pages keep
  // their original "Inc" wording verbatim.
  name: "Jupiter Research Services",
  displayName: "Jupiter Research Services",
  short: "JRS",
  tagline: "Delivering Solutions, Not Just Drugs",
  // Live-site contact values used consistently across the UI chrome.
  phone: "+1 848 248 1611",
  phoneHref: "18482481611",
  email: "projects@jrsllc.com",
  website: "www.jrsllc.com",
  location: "USA · Europe · India",
  shortDescription:
    "A trusted global partner for clinical-trial supply and pharmaceutical services — from comparator sourcing to storage and distribution.",
  networkLine:
    "Headquartered in the USA with operations in the UK, Germany, China and India.",
};

export type Location = { region: string; lines: string[]; note?: string };

export const locations: Location[] = [
  {
    region: "USA",
    lines: ["3 Kellogg Ct., Unit 10", "Edison, NJ 08831"],
  },
  {
    region: "Europe",
    lines: ["Keizersgracht 241, 1016EA", "Amsterdam"],
    note: "VAT ID# NL865915672B01 · KVK# 921711509",
  },
  {
    region: "India",
    lines: ["C/6 Anand Mangal III, Ambawadi", "Ahmedabad 380 007, Gujarat, India"],
  },
];

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Who We Are",
    href: "/about",
    children: [
      { label: "Our Story", href: "/about" },
      { label: "Standards of Excellence", href: "/standards-of-excellence" },
      { label: "CSR", href: "/csr" },
      { label: "Career", href: "/career" },
    ],
  },
  {
    label: "What We Do",
    href: "/services",
    children: [
      { label: "Comparator Sourcing", href: "/services/comparator-sourcing" },
      {
        label: "Clinical Trial Ancillary Supply",
        href: "/services/clinical-trial-ancillary-supply",
      },
      { label: "Clinical Trial Labeling", href: "/services/clinical-trial-labeling" },
      { label: "Secondary Packaging", href: "/services/secondary-packaging" },
      { label: "Storage & Distribution", href: "/services/storage-distribution" },
      {
        label: "Clinical Supply Strategy Consultation",
        href: "/services/clinical-supply-strategy-consultation",
      },
      {
        label: "Clinical Project Management",
        href: "/services/clinical-project-management",
      },
      { label: "Placebo Manufacturing", href: "/services/placebo-manufacturing" },
    ],
  },
  { label: "Global Market Access", href: "/global-market-access" },
  { label: "Contact", href: "/contact" },
];

// ── Homepage hero — the four source messages, presented as selectable panels ──
export type HeroPanel = {
  tab: string;
  title: string;
  subtitle?: string;
  body: string[];
  cta?: { label: string; href: string };
};

export const heroPanels: HeroPanel[] = [
  {
    tab: "Supply Chain",
    title: "Trusted, Robust, Regulatory-Compliant Supply Chain",
    body: [
      "Our expertise and capabilities make us a trusted partner for a hassle-free supply chain, encompassing comparator sourcing, clinical trial ancillary supplies, rescue medicines and more.",
      "We offer truly unmatchable access to specialty drugs, biologicals and biosimilar products, anti-cancer drugs, immunological products, generics, diluents, medical devices and laboratory equipment.",
    ],
    cta: { label: "Solution for You", href: "/services/comparator-sourcing" },
  },
  {
    tab: "Partnership",
    title: "Preferred Partnership, Clinical to Commercial",
    body: [
      "Simplified sourcing and continued support define us as a preferred partner for industry players, innovators and developers.",
      "We are driven to create unique and exceptional value for our esteemed customers with a customized, premium service model to help you switch from clinical development to commercial launch.",
    ],
    cta: { label: "Learn More", href: "/about" },
  },
  {
    tab: "Facilities & Logistics",
    title: "State of the Art Facilities & Logistics",
    body: [
      "Fully licensed, regulatory-compliant, GDP-standard facilities with secured access and continuous temperature monitoring provide a state-of-the-art environment for your products.",
      "Additionally, our global logistics network with validated shipping methods ensures full product integrity.",
    ],
    cta: { label: "Know More", href: "/services/storage-distribution" },
  },
  {
    tab: "Optimization & Consulting",
    title: "Clinical Supply Optimization and Consulting",
    body: [
      "Expertise — that is what we offer. Our experienced team will help you save a lot on costs and supplies. We provide customized, protocol-specific consultation to optimize sourcing strategy, packaging and labeling planning, distribution network and resupply cycles.",
      "We strive to deliver the mission of affordable treatments, innovative cures and a healthier society.",
    ],
    cta: {
      label: "Explore Consulting",
      href: "/services/clinical-supply-strategy-consultation",
    },
  },
];

// Compliance / standards marquee — drawn from Standards of Excellence copy.
export const complianceStandards = [
  "US-FDA",
  "DSCSA",
  "EU-FMD (Falsified Medicines Directive)",
  "ICH Q10",
  "ICH Q9 — Quality Risk Management",
  "GMP & GDP",
  "India — CTRI & CDSCO",
  "UK MHRA",
];

export const homeAbout = {
  eyebrow: "About Us",
  title: "One of the best clinical trial supply leaders",
  body: [
    "JRS is one of the leaders in sourcing and management of quality, certified, commercially available medicines — comparators, concomitant medication and rescue medication — for clinical trials.",
    "Our integrated services accelerate development and improve the lives of patients worldwide.",
  ],
  cta: { label: "Know More", href: "/about" },
  image: "/images/jrs/home/About_Us_JRS.png",
  alt: "Jupiter Research Services capability wheel — comparator sourcing, storage & distribution, packaging & labeling and ancillary supplies",
};

export const homeNetwork = {
  eyebrow: "Our Network",
  title: "A global reach that supports clients around the world",
  body: [
    "Headquartered in the USA with operations in the UK, Germany, China and India, we provide efficient solutions and serve global trials.",
    "We have access worldwide, sourcing from Europe, the USA and Asia Pacific.",
  ],
  cta: { label: "Know More", href: "/about" },
  image: "/images/jrs/home/Our_Network_JRS.png",
  alt: "Illustrated globe with connected network points representing Jupiter Research Services' worldwide reach",
};

export const stats = [
  { value: "2010", label: "Delivering clinical trial supplies since" },
  { value: "5", label: "Countries of operation — USA, UK, Germany, China & India" },
  { value: "2", label: "Continents in our 3PL warehousing network" },
  { value: "GDP", label: "Standard, temperature-controlled facilities" },
];

// ── Services (What We Do) — data-driven for /services and /services/[slug] ────
export type ServiceSection = {
  heading?: string;
  subheading?: string;
  body?: string[];
  items?: string[];
};

export type ServiceItem = {
  slug: string;
  title: string;
  shortLabel: string;
  summary: string;
  image: string;
  alt: string;
  intro: string[];
  sections: ServiceSection[];
};

export const services: ServiceItem[] = [
  {
    slug: "comparator-sourcing",
    title: "Comparator Sourcing",
    shortLabel: "Comparator Sourcing",
    summary:
      "Strategic, consultative sourcing of comparators, specialty drugs and reference products through an audited, licensed network.",
    image: "/images/jrs/services/ComparatorSourcing_Main.png",
    alt: "Gloved hand dispensing capsules from a bottle during comparator drug sourcing",
    intro: [
      "Increasing complexity and competition in the drug development cycle impacts the overall clinical study budget for sponsors, CROs and CDMOs. At Jupiter, we help optimize with potential savings in cost, time and resources.",
      "Our strategic approach to each sourcing project is where our clients understand the total value addition of working with Jupiter Research Services.",
      "We collaborate with our clients in a consultative and strategic approach, enabling our customers to conduct their clinical trials with the least worry about the supply chain.",
      "Our sourcing strategy comprises strong relationships with manufacturers, distributors and authorized wholesalers. We offer truly unmatchable access to specialty drugs, biologicals and biosimilar products, anti-cancer drugs, immunological products, generics, diluents, medical devices and laboratory equipment through our audited, reliable, regulatory-licensed network.",
      "We ensure that, as a customer, you are in possession of all authentic information.",
    ],
    sections: [
      {
        heading: "Best-in-class services",
        items: [
          "Strategic consulting with full-service procurement of drugs",
          "Single-point, end-to-end supply management",
          "Know-how, market intelligence and a wide-reach network",
          "Design and development consultancy with strategic distribution and optimization services",
          "Documentation support such as CoA, MSDS and Pedigree, as applicable",
          "Sourcing from your preferred country of origin",
        ],
      },
      {
        heading: "Central / Local / Open Market sourcing capabilities",
        subheading:
          "Our capabilities include sourcing through central, local and open-market strategy for:",
        items: [
          "Comparator drugs / specialty drugs / reference listed drugs / reference medicinal products",
          "Rescue, background, co-medication and standard of care",
          "One sample to large quantities, for short-term to long-term clinical trials",
          "Named Patient Programs",
        ],
      },
      {
        heading: "Due diligence",
        body: [
          "At Jupiter Research Services, we understand our client's requirements and perform due diligence to ensure that 100% honest and reliable feedback is provided on sourcing possibilities, along with the strategies.",
        ],
      },
      {
        heading: "Documentation, based on feasibility",
        items: [
          "Certificate of Analysis",
          "Certificate of Conformance",
          "Certificate of Origin(s)",
          "Pedigree Statement(s)",
          "Material Safety Data Sheets",
          "Temperature Excursion Data",
          "TSE/BSE Statements",
          "Stability Data",
          "Equivalence Statements",
        ],
      },
      {
        heading: "Pedigree statement",
        body: [
          "Pedigree statement(s) are provided for all orders and shipments to demonstrate full compliance with required storage and transit conditions.",
        ],
      },
    ],
  },
  {
    slug: "clinical-trial-ancillary-supply",
    title: "Clinical Trial Ancillary Supply",
    shortLabel: "Clinical Trial Ancillary Supply",
    summary:
      "A focal point for coordinating critical clinical trial supply management, consolidating non-drug supplies with our “Simplified Supplies” approach.",
    image: "/images/jrs/services/ClinicalTrialAncillarySupply_Main.png",
    alt: "Clinical tray with vials, syringes and a face mask representing clinical trial ancillary supplies",
    intro: [
      "At Jupiter Research Services, our Clinical Trial Supply division provides services for coordination in critical Clinical Trial Supply Management as a focal point.",
    ],
    sections: [
      {
        heading: "Additional supplies required by clinical trials",
        subheading:
          "In addition to investigational medicinal products, comparator drugs, rescue medications and other study-related drugs, clinical trials require a relentless partner for other supplies, including but not limited to:",
        items: [
          "Medical device(s)",
          "Laboratory equipment",
          "Diagnostic devices",
          "Testing devices",
          "Laboratory test kits",
          "Study subject reference material designing & printing",
          "Sourcing of packaging materials",
          "Personal protective equipment for participating sites",
        ],
      },
      {
        heading: "A variety of supplies from leading manufacturers",
        items: [
          "Diluents",
          "Dispensing IV bags",
          "Blinding sleeves",
          "Centrifuges",
          "Disposable products",
          "Refrigerators",
          "Freezers (-25°C, -70°C, -90°C)",
          "IV lines",
          "Infusion pumps",
          "Pulse oximeter(s)",
          "Ventilator(s)",
          "Incubator(s)",
          "Computers",
          "Printers",
          "ECG machines",
        ],
      },
      {
        heading: "Site material requirement",
        body: [
          "As a fundamental imperative to ensure on-time, accurate data recording at investigative sites, each site must be supplied with various trial materials, including site reference manuals, investigator literature, Case Report Forms (CRFs) and trial procedures.",
          "Due to the rise in complexity of many trials, the quantity of ancillary supplies and the number of diverse vendors needed to produce them has increased significantly. The difficulty of ensuring that essential supplies reach sites in a cost-efficient manner for global studies is even further amplified.",
          "Our ancillary supplies strategy is focused on consolidating non-drug supplies as much as possible. Our “Simplified Supplies” concept enables highly effective and efficient distribution of site shipments, even for a drop-ship shipment.",
        ],
      },
      {
        heading: "Jupiter's “Simplified Supplies” advantage",
        items: [
          "Accurate supply forecasts",
          "Sophisticated reporting on expiry dates",
          "Real-time shipment status",
          "Consolidation of procurement, storage, kitting & assembly, distribution, reverse logistics, return storage & reconciliation",
          "Import–export solutions per each country's regulations",
          "Local & global sourcing — our GLOCAL approach",
          "On-time study start-up, site activation and material availability for hassle-free, rapid enrollment with significantly reduced site efforts",
        ],
      },
    ],
  },
  {
    slug: "clinical-trial-labeling",
    title: "Clinical Trial Labeling",
    shortLabel: "Clinical Trial Labeling",
    summary:
      "Compliant clinical trial label text, design, printing and shipping — with in-house Just-In-Time capabilities and complementary expertise.",
    image: "/images/jrs/services/ClinicalTrialLabeling_Main.png",
    alt: "Blister-packed capsules beside printed labels representing clinical trial labeling services",
    intro: [
      "With an ever-changing regulatory landscape, emerging regulations such as US-FDA and EU CTR 2023, and evolving concepts of Decentralized Clinical Trials, it is imperative that clinical trial study drug supply labeling is compliant with all applicable requirements.",
      "At Jupiter Research Services, we drive clinical trial labeling text, design, printing and shipping with minimal to no risk.",
      "We offer label design, printing and shipping services as part of our Clinical Trial Supply Solutions, including:",
    ],
    sections: [
      {
        heading: "In-house label printing for Just-In-Time purposes",
        subheading: "Such as expiry update/extension, open-label trials, etc.",
        items: ["Auxiliary labels", "Masking labels", "Blinding labels / panels"],
      },
      {
        heading: "Network service offerings",
        subheading: "Designing, printing and shipping of:",
        items: ["Single panel", "Multi-panel", "Booklet(s)", "Wrap-around label"],
      },
      {
        heading: "Complementary expertise",
        items: [
          "Regulatory compliance consulting",
          "Label design",
          "Label printing",
          "Randomization",
          "Translation & back translation",
          "Adhesive validation study support",
        ],
      },
    ],
  },
  {
    slug: "secondary-packaging",
    title: "Secondary Packaging",
    shortLabel: "Secondary Packaging",
    summary:
      "Easy, affordable and fast secondary packaging — labeling, kitting and assembly — with blinding and compact-kit design expertise.",
    image: "/images/jrs/services/SecondaryPackaging_Main.png",
    alt: "Blister packs and packaging cartons representing secondary packaging services",
    intro: [
      "We offer easy, affordable, fast secondary packaging (labeling – kitting – assembly) services to complement and strengthen our “Simplified Sourcing” strategy.",
      "Our expertise with blinding design, compact kit design and block-box randomization has placed us at the top of the preferred-partners list for many industry leaders.",
    ],
    sections: [
      {
        heading: "Critical aspects involved",
        subheading:
          "Among the various critical aspects of Clinical Trial Supply Management, secondary packaging is an extremely crucial step, which involves:",
        items: [
          "Sample kit preparation",
          "Designing and sourcing of packaging material(s)",
          "Kitting & assembly of a study drug kit",
        ],
      },
      {
        heading: "Package types / dosage forms",
        items: [
          "Bottles",
          "Blister cards",
          "Dose packs",
          "Vials",
          "Syringes",
          "Pouches",
          "Tubes",
          "Inhalers",
        ],
      },
      {
        heading: "Speed and release",
        body: [
          "Our expedited packaging service offering has provided customers with a very short project start-up timeline of as little as just 8 weeks.",
          "Post release from the sponsor's quality team, the labeled supplies are released for further distribution to clinical trial sites for patient use.",
          "All distribution activities are performed with our integrated, controlled, monitored global network, assuring on-time delivery for hassle-free patient treatment and on-time patient enrollment and compliance.",
        ],
      },
    ],
  },
  {
    slug: "storage-distribution",
    title: "Storage & Distribution",
    shortLabel: "Storage & Distribution",
    summary:
      "Premium-class, temperature-controlled and monitored storage and distribution across the globe, with validated shippers and 24x7 monitoring.",
    image: "/images/jrs/services/StorageDistribution_Main.png",
    alt: "Warehouse aisle with stacked shelving and shipping cartons representing storage and distribution",
    intro: [
      "Clinical trials are absolutely touched and impacted by various distribution challenges such as local customs regulations, geo-political challenges, increased demands and competitive enrollment.",
      "Jupiter Research Services is capable of meeting and exceeding your needs for premium-class, temperature-controlled and monitored storage and distribution services for marketed/approved drugs, investigational medicinal products, ancillaries and laboratory test kits across the globe.",
      "Our global network provides assurance of on-time distribution.",
    ],
    sections: [
      {
        heading: "Value additions",
        items: [
          "Temperature-controlled & monitored facilities",
          "24x7 continuous monitoring with cloud-based data recording",
          "Calibrated systems & temperature loggers",
          "Validated shippers",
          "Quick dispatch (2 to 48 hours)",
          "Enabled tracking",
          "Proof of delivery (at no extra charge)",
          "Blinded shipments (no risks)",
        ],
      },
      {
        heading: "Temperature range(s)",
        items: [
          "Controlled room temperature / ambient: +15°C to +25°C",
          "Cold chain / refrigerated: +2°C to +8°C",
          "Frozen conditions: -25°C to -15°C",
        ],
      },
    ],
  },
  {
    slug: "clinical-supply-strategy-consultation",
    title: "Clinical Supply Strategy Consultation",
    shortLabel: "Clinical Supply Strategy Consultation",
    summary:
      "Protocol-specific consultation that adds value across vendor management, forecasting and IxRS/IRT — so you gain time for what matters most.",
    image: "/images/jrs/services/ClinicalSupplyStrategyConsultation_Main.png",
    alt: "Team reviewing analytics dashboards during a clinical supply strategy consultation",
    intro: [
      "Clinical trial success lies within the concept of “On-time Delivery with Highest Quality”.",
      "Our goal is to deliver services with value additions to ensure the success of our clients. We offer clinical supply strategy consultation to give you extra time for the major and important aspects such as site monitoring, enrollment, data management and safety reporting.",
    ],
    sections: [
      {
        heading: "We take on your ongoing challenges",
        subheading:
          "We will take up your burden for ongoing challenges such as:",
      },
      {
        heading: "Vendor Management",
        body: [
          "From manufacturing, packaging and labeling to distribution and technology vendors, we partner with your teams to optimize efforts and create cost-effective business solutions.",
        ],
      },
      {
        heading: "Forecasting",
        body: [
          "We have enabled several clients and strive to help you better anticipate resource and expenditure needs to optimize investment across all programs.",
        ],
      },
      {
        heading: "IxRS / IRT Consulting",
        body: [
          "In-depth technology training, support and planning — system design through UAT support per the approved clinical trial protocol.",
        ],
      },
    ],
  },
  {
    slug: "clinical-project-management",
    title: "Clinical Project Management",
    shortLabel: "Clinical Project Management",
    summary:
      "Comprehensive clinical management that keeps studies compliant with protocols and objectives, from study start-up through close-out.",
    image: "/images/jrs/services/ClinicalProjectManagement_Main.png",
    alt: "Clinician working on a laptop with project timeline overlays representing clinical project management",
    intro: [
      "Jupiter Research Services offers comprehensive clinical management services to ensure studies are compliant with protocols and overall clinical objectives.",
      "Our experienced team works with clients to plan, direct and coordinate clinical research projects from study start-up through to study close-out.",
    ],
    sections: [
      {
        heading: "Our clinical project management includes",
        items: [
          "Cross-functional stakeholder management",
          "Vendor management",
          "Budget management",
          "Reviewing study protocols and identifying any problems, seeking revisions where appropriate",
          "Monitoring study activities, ensuring compliance with protocols and all regulatory agencies",
          "Preparation of all study-related documentation",
          "Overseeing patient/subject enrollment and assessing eligibility",
          "Preparing for and participating in quality assurance audits",
          "Maintaining records of study activity",
          "Recording adverse events and side effects",
          "Collecting and interpreting study data",
        ],
      },
    ],
  },
  {
    slug: "placebo-manufacturing",
    title: "Placebo Manufacturing",
    shortLabel: "Placebo Manufacturing",
    summary:
      "Extensive, rapid and cost-effective placebo manufacturing through our partnered network — matching your IMP, comparator or treatment regime.",
    image: "/images/jrs/services/PlaceboManufacturing_Main.png",
    alt: "Assorted tablets and capsules on a surface representing placebo manufacturing",
    intro: [
      "A major question for most sponsors is about meeting the challenges of placebo matching.",
      "We recognize that the challenge of acquiring adequate placebos is considerable, whether it be matching a placebo or making an active comparator.",
      "Identical or absolute placebo for a blinded clinical trial is a key aspect of pharmacological research and development.",
      "We offer extensive, rapid and cost-effective services in the field of placebo manufacturing through our partnered network.",
      "Our team works with the analytical/scientific team to develop, design or technology-transfer the placebo(s) to match the investigational medicinal product, comparator(s) and/or other treatment regime(s).",
    ],
    sections: [
      {
        heading: "Ways we support blinded study integrity",
        items: [
          "Placebo to match study treatments",
          "Over-encapsulation of tablets & capsules",
          "Placebo liquid formulations for oral, topical or nasal administration",
          "Packaging blinding solutions tailored to the needs of your product & study design",
        ],
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
export function relatedServices(slug: string) {
  return services.filter((s) => s.slug !== slug);
}

// ── Who We Are ────────────────────────────────────────────────────────────────
export type TimelineEntry = {
  year: string;
  title: string;
  body: string;
  images: string[];
};

export const timeline: TimelineEntry[] = [
  {
    year: "2022",
    title: "One of the leading comparator sourcing services providers",
    body: "A well-known and reputed service provider for comparator sourcing and clinical trial supply services, we are a trusted, front-line supplier for many pharmaceutical / bio-pharmaceutical companies, CROs, CDMOs and CMO organizations.",
    images: ["/images/jrs/about/time-line01.png", "/images/jrs/about/time-line05.png"],
  },
  {
    year: "2018",
    title: "Adding services such as packaging, storage & distribution",
    body: "Jupiter Research Services began offering clinical trial supply blinding services, secondary packaging & labeling, and storage & distribution services.",
    images: ["/images/jrs/about/time-line02.png", "/images/jrs/about/time-line06.png"],
  },
  {
    year: "2014",
    title: "Offering our expertise to the global market",
    body: "After the successful establishment of clinical trial supply services in the emerging market, we continued to offer our expertise to global customers with unparalleled access to branded, innovator and specialty life-saving drugs from the US market.",
    images: ["/images/jrs/about/time-line03.png", "/images/jrs/about/time-line07.png"],
  },
  {
    year: "2010",
    title: "Starting the journey with comparator sourcing",
    body: "Jupiter Research Services, a pioneer in “cater to deliver — customized clinical trial supply services”, started the journey with comparator sourcing and medical devices for oncology and immunology clinical trials.",
    images: ["/images/jrs/about/time-line04.png", "/images/jrs/about/time-line08.png"],
  },
];

export const visionMission = {
  vision: {
    title: "Vision",
    body: "Our focus is to support the continuous development of better health solutions and satisfy patients' medical needs by ensuring ethical business practices, intense delivery, impeccable customer service, quality commitment and passionate people.",
    image: "/images/jrs/about/vision_JRS.png",
    alt: "Hand holding a paper with a target symbol against a modern building, representing vision and focus",
  },
  mission: {
    title: "Mission",
    body: "Our mission is to be the preferred supplier to all our clients and to support clinical development through economic supplies and on-time delivery for a healthier world.",
    image: "/images/jrs/about/mission_jrs.png",
    alt: "A dart striking the center of a bullseye, representing precision and mission focus",
  },
};

// Core values (used by ValuesSection).
export const values = [
  {
    title: "Commitment",
    description:
      "We are committed to supporting drug development for a better, healthier world and to delivering cost-effective solutions on time.",
  },
  {
    title: "Collaboration",
    description:
      "We collaborate as a team with our network and customers for comprehensive solutions.",
  },
  {
    title: "Trust",
    description:
      "We respect our commitments because they build trust with our customers and suppliers.",
  },
  {
    title: "Empowerment",
    description:
      "We continuously strengthen our team of passionate people for customer allegiance, empowering our customers for the timely conduct of clinical trials to support innovative and cost-effective medical solutions.",
  },
];

export const coreValuesImage = {
  image: "/images/jrs/about/corevalues.png",
  alt: "Hands joined together in the center of a circle, representing teamwork and shared values",
};

// Standards of Excellence.
export const standards = {
  quality: {
    title: "Quality",
    body: [
      "We focus on continuous improvement, leading by example, and treating quality as imperative — above and beyond the standards.",
      "Our Quality Management System (QMS) is designed to comprehensively safeguard the quality of medicinal products for their intended use. To achieve this, we regularly comply with guiding principles and best practices.",
      "Our QMS incorporates Good Manufacturing and Distribution Practices, ICH Q10 pharmaceutical quality guidelines and ICH Q9 Quality Risk Management principles. It facilitates innovation and continuous improvement through effective monitoring and documenting practices to meet the expectations of our Quality Policy and Standard Operating Procedures.",
    ],
    image: "/images/jrs/standards/quality_JRS.png",
    alt: "Warehouse worker in a safety vest and hard hat scanning inventory, representing quality operations",
  },
  compliance: {
    title: "Global Compliance",
    body: [
      "Jupiter Research Services is committed to achieving the highest levels of compliance and abiding by country-specific laws and regulations that apply to our global network.",
      "We regularly comply with guiding principles and best practices such as US-FDA, DSCSA guidelines, EU-FMD (Falsified Medicines Directive), India — CTRI & CDSCO, and UK MHRA.",
    ],
    image: "/images/jrs/standards/global_compliance.png",
    alt: "Hand interacting with digital compliance and quality-checkmark icons",
  },
  warehouses: {
    title: "Our Warehouses",
    subtitle: "Simplified Sourcing to Diligent Distribution",
    body: [
      "We have standardized our quality management system to work across all global markets.",
      "At Jupiter Research Services, we have established a global third-party logistics (3PL) warehouse network to support distribution around the world. We currently have warehouse capabilities in multiple geographic regions across 2 continents. These warehouses enable us to serve our customers across all major markets.",
      "This robust and diversified supply chain supports our core philosophy of “Delivering Solutions, Not Just Drugs”.",
    ],
    image: "/images/jrs/standards/warehouses.png",
    alt: "Long, well-lit warehouse aisle with high racking, representing the 3PL warehouse network",
  },
};

// Corporate Social Responsibility.
export const csr = {
  title: "People",
  body: [
    "At Jupiter Research Services, we are dedicated to making the world a better, more harmonized and healthier place.",
    "Alongside our employees, associates and partners, we are wholly devoted to our responsibility for the care and well-being of the people around us.",
    "Jupiter Research Services continues to partner with multiple organizations to deliver supplies such as food, medicines and primary healthcare support for populations with unmet needs.",
    "We are in relentless and continuous pursuit of a better, safer, healthier and happier world — a warm environment where people are unconditionally welcome.",
  ],
  quote: "We are proud! We are Jupiter Research Services.",
  image: "/images/jrs/csr/people.png",
  alt: "Children sitting together outdoors in a rural community setting",
};

// Global Market Access.
export const globalMarketAccess = {
  title: "Global Market Access for Innovative Therapies, Treatments & Diagnostics",
  intro: [
    "Navigating market access for innovative therapies has become increasingly complex due to tighter healthcare budgets, a more competitive pharmaceutical landscape, and varying regulations across countries. Early planning is essential and requires the support of experts who understand the specific challenges and decision-making criteria in health technology assessments.",
  ],
  image: "/images/jrs/global-market-access/globalmarketaccess_Main.png",
  alt: "A globe with a stethoscope, representing global healthcare market access",
  programs: [
    "Managed Access Program(s)",
    "Patient Access Program(s) or Named Patient Program(s)",
    "Early Access Program(s)",
    "Expanded Access Program(s)",
    "Compassionate Use Program(s)",
  ],
  serviceBody: [
    "Implementing a Managed Access program can be unpredictable.",
    "Despite meticulous planning, pharmaceutical and biotech companies often face uncertainty about demand, patient access requests, and program scale.",
    "The first request might come from a patient outside the initial scope, demand may differ from forecasts, and the program scope may need to adjust with the global commercial roll-out.",
    "Pharmaceutical and biotech companies need a partner who can do more than just execute the plan. They need a partner with the capability, experience and resources to adapt and ensure no eligible patient goes without treatment.",
    "With over 15 years of experience across 100+ programs, Jupiter Research Services helps pharmaceutical and biotech companies navigate this dynamic global environment.",
    "Boasting the industry's largest team focused on early access and expertise in supplying 50+ countries, Jupiter Research Services ensures the right medicine reaches the right patient at the right time.",
    "Getting early access right is critical, which is why pharmaceutical and biotech companies trust Jupiter Research Services.",
  ],
  person: {
    name: "Pratik Shah",
    image: "/images/jrs/global-market-access/pratik-shah.png",
    alt: "Neutral profile avatar representing Pratik Shah",
    bio: "A geneticist by education and clinical researcher by specialization, Mr. Pratik Shah is a meticulous professional with a diverse career spanning clinical research, clinical trial management, project management, supply chain management, and CMC & Regulatory Affairs. He works with physicians globally and liaises with manufacturers to ensure “the Right Medication to the Right Patient at the Right Time within the Right Conditions”.",
  },
  supplyChainTitle: "Managed Access Supply Chain",
  supplyChainLede: "Worldwide reach: international & national, global & local.",
  supplyChainIntro:
    "Our clients — including pharmaceutical, biopharmaceutical and therapeutics companies, and patients — benefit from our sustained investment in the people, locations, partnerships and technology that make us a truly global business:",
  supplyChain: [
    "High-quality, wholly owned and integrated distribution chain",
    "Program and product/brand managers based ‘in region’",
    "Global and local network of suppliers and supply chain partners, enabling us to access ‘difficult’ and ‘controlled’ access products",
    "Patient-level support",
    "50+ countries shipped to in the last 24 months",
    "1,100+ employees providing support and expertise from 14 offices",
  ],
  closing:
    "In addition to global services, effective commercialization and access require footprint, resources and regional expertise in a particular territory — Jupiter Research Services should be your partner of choice for any elements you cannot perform in-house.",
};

// ── Footer link groups ───────────────────────────────────────────────────────
export const footerTalkToUs = [
  { label: "About Us", href: "/about" },
  { label: "Comparator Sourcing", href: "/services/comparator-sourcing" },
  { label: "Clinical Project Management", href: "/services/clinical-project-management" },
  { label: "Storage & Distribution", href: "/services/storage-distribution" },
  { label: "Resources", href: "/resources" },
  { label: "Career", href: "/career" },
  { label: "Contact", href: "/contact" },
];

export const footerSupport = [
  { label: "FAQs", href: "/faq" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Cookie Policy", href: "/cookie-policy" },
];

export const newsletterLine = "Get our offers & news in your inbox.";

// ── Media types (retained for SafeMedia/SafeImage) ───────────────────────────
export type Media = {
  type: "image" | "video";
  src: string;
  poster?: string;
  alt: string;
};

// ── Legal pages (content preserved verbatim; formatting only) ────────────────
export type LegalSection = { heading?: string; body: string[] };
export type LegalPage = {
  slug: string;
  title: string;
  meta: string;
  effective?: string;
  sections: LegalSection[];
};

export const legalPages: Record<string, LegalPage> = {
  "terms-and-conditions": {
    slug: "terms-and-conditions",
    title: "Terms & Conditions",
    meta: "Read the terms and conditions governing use of the Jupiter Research Services website.",
    effective: "Last modified Dec 16, 2023",
    sections: [
      {
        body: [
          "Jupiter Research Services Inc is a corporation organized and existing under the laws of the State of New Jersey with a primary place of business located at 3 Kellogg Ct., Unit 10, Edison, New Jersey 08831. By using this website found at www.jrsInc.COM, including any services enabled by third party technology through the website, such as software services provided by Google (collectively, the “Website”), you agree to these terms and conditions of use without limitation or qualification.",
          "Jupiter Research Services Inc reserves the right to modify these terms and conditions at any time. By using the Website following such modification, you agree to these terms and conditions as modified. These terms and conditions incorporate by reference Jupiter Research Services Inc’s Return Policy. In the event of any conflict between the terms and conditions set forth in the Return Policy and these terms and conditions, the Return Policy shall govern.",
        ],
      },
      {
        heading: "Intellectual Property",
        body: [
          "This site is protected by copyright and other intellectual property rights. As between you and Jupiter Research Services Inc, all content on the Website including trademarks, text, graphics, logos, coding, videos, etc. is the property of Jupiter Research Services Inc, and is protected by applicable intellectual property laws. You may not distribute, adapt, or create derivative works for commercial purposes without the express written consent of Jupiter Research Services Inc.",
        ],
      },
      {
        heading: "Disclaimers",
        body: [
          "Jupiter Research Services Inc provides the Website for informational purposes, and nothing contained on the Website constitutes medical or pharmaceutical advice. The information is not intended to be a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of a physician or other qualified health provider with any questions you may have regarding a medical condition.",
          "Never disregard professional medical advice or delay in seeking it because of something you have read on the Website.",
          "Jupiter Research Services Inc provides the information on the Website “AS IS,” and makes no warranty or representation, and disclaims any warranty or representation that the Website contains no errors, is up to date, is otherwise accurate. Jupiter Research Services Inc disclaims all warranties of merchantability and fitness for a particular purpose. The Website user assumes all risk from his or her use of the Website.",
        ],
      },
      {
        heading: "Indemnification",
        body: [
          "You agree to defend, indemnify, and hold harmless Jupiter Research Services Inc and its affiliates, employees, partners, and officers from any claim made by a third party arising from and against any and all actions, causes of action, liabilities, claims, suits, judgments, liens, awards, and damages, or any kind or nature whatsoever, related to your use of this Website, including without limitation all costs, expenses, and attorneys’ fees, including those related to the establishment of this indemnification, whether or not specifically awardable under court rules.",
        ],
      },
      {
        heading: "Third Party Websites and Services",
        body: [
          "The Website may contain links to third party websites or use the services of third-party technology providers. Jupiter Research Services Inc does not provide any express or implied warranty, and hereby disclaims the same, regarding any performance of third-party websites or services. By using the Website, you agree to abide by the terms and conditions governing the use of such third-party services.",
        ],
      },
      {
        heading: "Governing Law and Choice of Forum",
        body: [
          "By accessing this site, you agree these terms shall be governed by and construed in accordance with the laws of the State of New Jersey, USA. You agree to consent to the exclusive jurisdiction of the courts of the State of New Jersey in any dispute concerning any provision of these terms and conditions.",
        ],
      },
      {
        heading: "Liability Waiver",
        body: [
          "Nothing in these terms and conditions shall operate to modify any liability waiver or similar document you may have executed in connection with your receipt of goods or services from Jupiter Research Services Inc, including but not limited to any waiver, indemnification, or limitation of liability set forth in the Return Policy or any other agreement by and between you and Jupiter Research Services Inc.",
        ],
      },
      {
        heading: "Photo, Image, Content Release",
        body: [
          "Any submissions to the Website in either text, image or video form may be reproduced by Jupiter Research Services Inc for use in its marketing materials, and you hereby grant to Jupiter Research Services Inc a nonexclusive, worldwide, perpetual, royalty-free, transferrable, sublicensable right to make such use.",
        ],
      },
      {
        heading: "These Terms of Use May Change",
        body: [
          "Jupiter Research Services Inc reserves the right to update or modify these terms of use at any time without prior notice. Your use of this website following any such change constitutes your agreement to follow and be bound by the terms of use as changed. For this reason, we encourage you to review these terms of use every time you use this website. These terms of use were last revised on July 10, 2018.",
        ],
      },
      {
        heading: "Limitation Of Liability",
        body: [
          "Your use of this website is at your sole risk. Under no circumstances, shall jupiter research services Inc, its affiliates or any of their respective directors, officers, employees, or agents, be liable for any direct or indirect losses or damages arising out of or in connection with your use of or inability to use this website or your reliance on any information provided on this website.",
          "This is a comprehensive limitation of liability that applies to all losses and damages of any kind whatsoever, whether direct or indirect, general, special, incidental, consequential, exemplary or otherwise, including without limitation, loss of data, revenue or profits.",
          "This limitation of liability applies whether the alleged liability is based on contract, negligence, tort, strict liability or any other basis and even if an authorized representative of jupiter research services Inc or its affiliates has been advised of or should have known of the possibility of such damages.",
        ],
      },
      {
        heading: "Entire Agreement",
        body: [
          "These terms and conditions together with the terms and conditions that apply to the use of any third-party services provided through the Website, constitute the entire agreement of the parties respecting their subject matter. These terms and conditions supersede all prior and contemporaneous communications and understandings and agreements, written or oral, between the parties relative to their subject matter and merge all discussions between them.",
        ],
      },
    ],
  },
  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy Policy",
    meta: "Learn how Jupiter Research Services handles and protects the information collected through its website.",
    effective: "Effective Date: March 15, 2022",
    sections: [
      {
        body: [
          "Jupiter Research Services Inc values its customers and respects their privacy, and protecting your information is important to us. This Privacy Policy details how Jupiter Research Services Inc handles and maintains the information collected when you visit or use the website found at www.jrsInc.com, whether accessed via computer, mobile device or otherwise, as well as through the relationships with our customers. Use of our services generally is governed by our Terms and Conditions.",
          "This policy describes our disclosure policies, as well as the choices that you have regarding use, access, and correction of your information. This policy does not describe information collection policies and practices of websites and platforms that we do not provide, including those linked to or integrated with our website.",
          "Jupiter Research Services Inc encourage you to review this Privacy Policy periodically. Your use of the website constitutes consent to the terms contained in this Privacy Policy. If you do not agree with the practices described in this Privacy Policy, you should not use our website or services.",
          "If you have any questions about this Privacy Policy or how we use your information more generally, please contact us at project@jrsInc.com",
        ],
      },
      {
        heading: "Registration and Other Information You Provide",
        body: [
          "Jupiter Research Services Inc collect personally identifiable information about you which you affirmatively choose to submit to us, such as your name, e-mail address, mailing address, and business contact information. Jupiter Research Services Inc collect account information from our customers, including business firmographic data and trade references as applicable. Jupiter Research Services Inc will record and maintain your order history.",
          "From time to time, we may also automatically collect certain information that may be considered personally identifiable information, such as the IP address of your computer or network connection, logins, time stamps, web browser and operating system, and similar usage data. Jupiter Research Services Inc may also collect information from you if you attend one of the conferences that we participate in or during phone calls with an Jupiter Research Services representative.",
        ],
      },
      {
        heading: "Usage Information",
        body: [
          "Jupiter Research Services Inc may collect non-personally identifiable information such as the time and date of your visit, your location, the pages, and other content that you access, and the number of times you return to the website. This information is used in the aggregate for our internal marketing and similar purposes. This usage information may be collected via tracking technologies, including:",
        ],
      },
      {
        heading: "Cookies and Log Files",
        body: [
          "Jupiter Research Services Inc uses cookies and web log files to track usage of our services on the website. A cookie is a small data file which resides on your computer, and which allows us to recognize you as a user when you return using the same computer and web browser. Cookie data is used to customize your experience when you use the website. You can configure your internet browser to warn you each time a cookie is being sent or to refuse cookies completely.",
          "However, if you opt not to accept cookies from our website, you may not be able to take full advantage of all of the features on our website.",
        ],
      },
      {
        heading: "Web Beacons",
        body: [
          "Jupiter Research Services Inc may use web beacons to help us better manage content on our services by informing us of what content is effective. Web beacons are tiny graphics with a unique identifier, similar in function to cookies, and are used to track the online movements of web users. This information is used to help improve the overall quality and user experience.",
          "Embedded Script is programming code that collects information about your interactions with a website, such as the links you click on. The code is temporarily downloaded onto your computer or other device from our server or a third-party service provider and is deactivated or deleted when you disconnect from the website.",
          "Jupiter Research Services Inc may also integrate into the website technology provided by third parties (e.g., Google Analytics) to accomplish this information collection, and use a variety of other technologies that collect similar information for security and fraud detection purposes.",
        ],
      },
      {
        heading: "How We Use Information We Collect",
        body: [
          "Jupiter Research Services Inc use the information that we collect to provide you with the products and services found on our website, as well as to improve our site and to learn about how it is used and accessed. We may use information we collect to analyze user behavior as a measure of interest in and use of the website.",
          "Your information may be used in connection with your use of our products and services, such as responding to user inquiries, providing customer service, sending administrative information, and to personalize your user experience. We may use customer information to better understand our users and to improve upon and expand our services and products.",
          "Jupiter Research Services Inc may use your information to contact you in the future to tell you about new or additional services, promotions, opportunities, and other general information about Jupiter Research Services Inc that we believe will be of interest to you. Related, we may share pertinent personal information with select affiliates and partners for the purposes of marketing, customer support, account management, and similar.",
          "You may opt out of any marketing or promotional message by clicking on the link in the bottom of the message. Even if you opt out, we may still contact you in connection with your continued use of our products and services.",
          "We do not sell, trade, or rent your personal information provided by you to third parties for their own purposes. Jupiter Research Services Inc will only use your payment processing information with your explicit consent.",
        ],
      },
      {
        heading: "Other Disclosures of Information",
        body: [
          "Jupiter Research Services Inc may disclose information about you to third parties if we have a good-faith belief that we are required to do so by law or legal process, to respond to legal claims, or to protect our rights, property, or safety, or the rights, property, or safety of others. We may disclose information about you to a successor organization in the event of a merger, acquisition, bankruptcy, or other sale or disposition of all or a portion of our assets.",
          "The successor organization’s use and disclosure of your personal information will continue to be subject to this policy unless (i) a court orders otherwise, for example a bankruptcy court; or (ii) the successor organization gives you notice that your personal information will be subject to the successor organization’s own policy, along with an opportunity for you to opt out (which may cause you not to be able to continue to use the website).",
          "If you submit personal information after such a transfer, that information may be subject to the successor entity’s policy.",
        ],
      },
      {
        heading: "Updating Your Information",
        body: [
          "If you wish to amend or update your personal information, you may do so by contacting us at project@jrsInc.com, A member of our customer service team will be in touch with you soon after receipt of your message. You should be aware, however, that by opting out or amending your information you may no longer be able to enjoy some of the features of our website and services.",
        ],
      },
      {
        heading: "Do Not Track",
        body: [
          "Jupiter Research Services Inc don’t have track users over time and across third party websites to provide targeted advertising and therefore do not respond to “do not track” signals. Third parties that have content embedded within the service such as a social feature may set cookies on a user’s browser and/or obtain information about the fact that a web browser visited a specific location from a certain IP address.",
          "Third parties cannot collect any other personally identifiable information from the service unless you provide it to them directly.",
        ],
      },
      {
        heading: "Information Security",
        body: [
          "Jupiter Research Services Inc takes commercially reasonable security and backup measures to protect the information submitted to us. However, no method of transmission over the internet, or method of electronic security, is 100% secure. Therefore, while we strive to protect your information, we cannot guarantee its absolute security. Jupiter Research Services Inc encourage our customers and partners to retain copies of all uploaded information on their own systems.",
        ],
      },
      {
        heading: "Children’s Privacy",
        body: [
          "Jupiter Research Services Inc do not knowingly collect any personal information from children under 13 years of age without parental consent. If we learn that a child under the age of 13 has provided us with personal information, or that such personal information has otherwise been inadvertently collected, we will delete it in accordance with applicable law.",
        ],
      },
      {
        heading: "Other User Privacy",
        body: [
          "If you are a user that has been provided access to Jupiter Research Services Inc or any part of our platform through your company purchase agreement, your employer may require that one or more users have global rights to access all information of every user that has access through the company. If you have any questions or concerns regarding the rights of other individuals in your company to access your user information or usage logs, you should address those questions to your administrator.",
        ],
      },
      {
        heading: "Consent to Transfer",
        body: [
          "Jupiter Research Services Inc is operated in the United States. If you are located outside of the United States, please be aware that information we collect will be transferred to and processed in the United States.",
          "By using the Jupiter Research Services Inc website or the Services, or providing us with any information, you fully understand and unambiguously consent to this transfer, processing, and storage of your information in the United States, a jurisdiction in which the privacy laws may not be as comprehensive as those in the country where you reside and/or are a citizen.",
        ],
      },
      {
        heading: "Changes to this Privacy Policy",
        body: [
          "Jupiter Research Services Inc may update this Privacy Policy at any time and any changes will be effective upon posting. In the event there are material changes to the way we treat your personal information, we will display a notice on the website, or through other means. Continued use of the website or our services after any update will constitute your agreement to the new policy.",
        ],
      },
    ],
  },
  "cookie-policy": {
    slug: "cookie-policy",
    title: "Cookie Policy",
    meta: "Understand how Jupiter Research Services uses cookies and how you can manage them.",
    sections: [
      {
        heading: "Introduction",
        body: [
          "This website is operated by Jupiter Research Services Inc, 3 Kellogg Ct, Unit 10, Edison, New Jersey 08831. Jupiter Research Services Inc is responsible for the processing of data as shown in the privacy policy and cookies page.",
        ],
      },
      {
        heading: "Cookies Explanation",
        body: [
          "A cookie is a text file sent by a web server to a web browser and stored in the browser. The file is then sent back to the server each time the browser requests a page from the server. This enables the web server to identify and track the web browser.",
          "We may send a cookie which may be stored by your browser on your computer’s hard drive. The information we obtain from the cookie could be used to improve the website’s usability and for marketing purposes. We may also use that information to recognize your computer when you visit our website, and to personalize our website for you.",
          "Browsers usually will allow you to refuse cookies but this could have a negative impact on the usability of many websites.",
        ],
      },
      {
        heading: "What cookies do we use?",
        body: [
          "For the website http://www.jrsInc.com we use functional, analytical and tracking cookies.",
        ],
      },
      {
        heading: "Services",
        body: [
          "Some of the services we use such as Google Analytics and Mailchimp set cookies to allow us to gather anonymous data about your usage of our website.",
        ],
      },
      {
        heading: "Acceptance of Cookies",
        body: [
          "By continuing to use the website and accepting the Cookie Consent Bar you acknowledge that you accept our cookies.",
        ],
      },
      {
        heading: "Adjustments",
        body: [
          "Our Cookies page may adjust from time to time. These adjustments will be shown on this page.",
        ],
      },
      {
        heading: "Your Rights",
        body: ["You are able to delete cookies via your browser settings."],
      },
      {
        heading: "Contact",
        body: [
          "Do you want more information about our Terms of Use? Please contact us at projects@jrsInc.com or call us at +848 248 1611. Our IT and Marketing department can provide you with more information.",
        ],
      },
    ],
  },
};
