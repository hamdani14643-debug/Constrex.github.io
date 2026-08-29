/* ============================================================
   CONSTREX CONTENT LIBRARY
   Production copy. Project profiles are explicitly illustrative.
   ============================================================ */

export type Discipline = {
  slug: string;
  title: string;
  group: "Design" | "Build" | "Engineering" | "Interiors" | "Advisory";
  eyebrow: string;
  summary: string;
  image: string;
  intro: string[];
  scope: { title: string; body: string }[];
  deliverables: string[];
  indicative?: { label: string; value: string }[];
  faqs: { q: string; a: string }[];
  metaTitle: string;
  metaDescription: string;
};

export const disciplines: Discipline[] = [
  {
    slug: "architecture",
    title: "Architecture",
    group: "Design",
    eyebrow: "01 — Design",
    summary:
      "Buildings conceived in plan, section and detail — resolved before a single brick is laid, so nothing on site is improvised.",
    image: "/media/hero-facade.jpg",
    intro: [
      "Architecture at CONSTREX begins with the land. Orientation, setback, view corridor, wind path and the municipal envelope are established before form is drawn, because in Pakistan the difference between a good house and an exceptional one is decided by how intelligently the site is read.",
      "Our studio works in a continuous line from concept sketch to issued-for-construction detail. The same team that draws the cantilever also reviews the shuttering that builds it. That continuity is rare, and it is the reason our buildings finish the way they were rendered.",
      "We design for the climate we actually have — long summers, monsoon, dust and rising energy costs — using deep reveals, thermal mass, cross-ventilation and shading geometry rather than dependent mechanical comfort.",
    ],
    scope: [
      { title: "Concept & Feasibility", body: "Site analysis, coverage and FAR studies, massing options, permissible envelope modelling and an honest indication of what the project will cost to build." },
      { title: "Schematic Design", body: "Plans, sections, elevations, 3D massing and a materials narrative that fixes the architectural language early." },
      { title: "Design Development", body: "Coordination with structural, MEP and landscape disciplines. Every conflict is resolved on paper, where changes cost nothing." },
      { title: "Municipal Approvals", body: "Drawings prepared and submitted to CDA, LDA, RDA, GDA or the relevant development authority, with follow-through to approval." },
      { title: "Construction Documentation", body: "Dimensioned setting-out, joinery schedules, facade detailing, waterproofing and finishing notes — detailed enough to be priced without guesswork." },
      { title: "3D Visualisation", body: "Photorealistic exteriors, interiors and walkthroughs so decisions are made with eyes open, not imagined." },
    ],
    deliverables: [
      "Site analysis and feasibility report",
      "Permissible envelope and coverage study",
      "Concept design set with 3D massing",
      "Municipal submission drawings",
      "Issued-for-construction drawing package",
      "Finishes, joinery and detail schedules",
      "Photorealistic visualisation set",
    ],
    indicative: [
      { label: "Concept to IFC set", value: "6 – 12 weeks (typical residence)" },
      { label: "Municipal approval", value: "Authority-dependent timeline" },
    ],
    faqs: [
      { q: "Can you work with an architect we have already appointed?", a: "Yes. We regularly execute designs prepared by external architects. We begin with a drawing review and constructability report so that any structural or budget conflict is identified before construction, not during it." },
      { q: "Do you handle CDA approval?", a: "We prepare and submit approval drawings to the relevant development authority and manage the process to approval. Statutory timelines and fees are set by the authority and are billed at actual." },
      { q: "What is included in the concept stage?", a: "Site analysis, two to three massing options, a recommended scheme with plans and 3D views, and an indicative construction budget. This is the stage where the largest savings are made." },
    ],
    metaTitle: "Architecture Company in Pakistan | Architectural Design Services — CONSTREX",
    metaDescription:
      "Architecture design services in Pakistan: site analysis, concept design, municipal approvals and issued-for-construction documentation by CONSTREX (Pvt.) Ltd, Islamabad.",
  },
  {
    slug: "gray-structure",
    title: "Gray Structure",
    group: "Build",
    eyebrow: "02 — Structure",
    summary:
      "The permanent part of the building. Engineered foundations, frames and slabs built to drawing, tested, and documented for the record.",
    image: "/media/gray-structure.jpg",
    intro: [
      "Everything cosmetic can be changed later. The structure cannot. Our gray structure division is built around one conviction: a building's real quality is invisible within six months of handover, and it lives in the reinforcement, the cover, the concrete grade, the curing and the level.",
      "Every element is constructed against a signed structural drawing, not against habit. Bars are checked for diameter, spacing, development length and cover before pouring. Slabs are checked for level across the full bay. Concrete is batched to the specified mix and cube-tested.",
      "We publish a photographic and written record of every concealed element before it is closed. You receive it. It is the only honest way to verify work you will never see again.",
    ],
    scope: [
      { title: "Excavation & Foundations", body: "Survey-controlled excavation, strutting where required, raft, isolated or combined footings designed for the assessed bearing capacity of the soil." },
      { title: "Structural Frame", body: "Columns, beams and shear elements to engineer's drawings, with reinforcement inspection at every stage before any pour." },
      { title: "Slabs & Staircases", body: "Solid, ribbed or post-tensioned slabs as designed, level-checked bay by bay, with correct propping and striking times respected." },
      { title: "Masonry & Blockwork", body: "Aligned, plumb, bonded and lintelled blockwork with proper curing — the substrate that determines how well every finish performs." },
      { title: "Waterproofing & DPC", body: "Damp-proof courses, roof waterproofing, water-retaining structures and bathroom treatment tested before finishes are applied." },
      { title: "Quality Documentation", body: "Reinforcement photographs, cube test results, level surveys and pour logs issued to the client at each milestone." },
    ],
    deliverables: [
      "Soil investigation review and foundation recommendation",
      "Structural drawing package, signed by engineer of record",
      "Bar bending and pour schedules",
      "Concrete cube test records",
      "Pre-concealment photographic record",
      "Level and plumb survey at each slab",
      "Milestone quality inspection reports",
    ],
    indicative: [
      { label: "Typical residence frame", value: "8 – 14 months, weather and approvals permitting" },
      { label: "Cube testing", value: "Every pour, per mix design" },
    ],
    faqs: [
      { q: "What is included in a gray structure contract?", a: "Excavation, foundations, structural frame, slabs, staircases, blockwork, lintels, DPC and roof waterproofing, scaffolding, site safety and milestone quality documentation. Finishes, MEP fittings and joinery are excluded and priced separately." },
      { q: "Can I appoint you for gray structure only and handle finishes myself?", a: "Yes. It is a common route for clients who want control over finishes. We strongly recommend a joint pre-handover inspection and a written finishes interface note so that later trades do not damage completed structure." },
      { q: "How is quality verified if the work is buried?", a: "We photograph and log reinforcement before every pour and share the record with you. Cube tests are taken per pour and results are issued. You are invited to inspect at each hold point." },
      { q: "Do you provide a structural warranty?", a: "Structural defects arising from workmanship are rectified under our defects liability period, stated in the contract. The engineer of record carries professional responsibility for the design." },
    ],
    metaTitle: "Gray Structure Construction in Pakistan | Engineered Frames — CONSTREX",
    metaDescription:
      "Gray structure contractors in Pakistan: engineered foundations, RCC frames, slabs, blockwork and waterproofing with photographic quality records. CONSTREX (Pvt.) Ltd.",
  },
  {
    slug: "turnkey",
    title: "Turnkey Construction",
    group: "Build",
    eyebrow: "03 — Delivery",
    summary:
      "One contract, one accountable party, one number to call. From demolition to the last cushion being placed.",
    image: "/media/villa-night.jpg",
    intro: [
      "The traditional Pakistani build asks the owner to become a project manager, arbitrator and procurement officer, usually while holding a full-time job in another city or another country. It is why so many projects run late, over budget and out of goodwill.",
      "A turnkey contract transfers that burden to us. We design, engineer, procure, build, fit out, commission and hand over a completed building at an agreed price against an agreed programme, with a single point of accountability.",
      "The discipline that makes it work is documentation: a priced BOQ, a baseline programme, weekly progress reporting and a change-order process that nothing bypasses.",
    ],
    scope: [
      { title: "Single-Point Delivery", body: "Design, approvals, structure, MEP, finishes, joinery, furnishing and commissioning under one responsible contract." },
      { title: "Fixed or Guaranteed-Maximum Pricing", body: "A measured BOQ with rate analysis, offered as a lump sum or with a guaranteed ceiling and shared-savings mechanism." },
      { title: "Programme Management", body: "A baseline programme, lookahead schedules, critical-path tracking and weekly written progress reports with photographs." },
      { title: "Procurement & Logistics", body: "Vendor prequalification, comparative quotations, material approval samples and site delivery sequencing." },
      { title: "Overseas Client Protocol", body: "Time-zone-appropriate reporting, video site walks, digital approvals and a named client manager." },
      { title: "Handover & Aftercare", body: "As-built drawings, O&M manuals, warranties, snag-free handover and a scheduled defects liability visit." },
    ],
    deliverables: [
      "Fixed or guaranteed-maximum price with priced BOQ",
      "Baseline construction programme",
      "Weekly progress report with photography",
      "Material approval and sample register",
      "Change order log with cost and time impact",
      "As-built drawings and O&M documentation",
      "Defects liability aftercare schedule",
    ],
    indicative: [
      { label: "Typical villa, design to handover", value: "14 – 24 months" },
      { label: "Reporting cadence", value: "Weekly written, monthly cost reconciliation" },
    ],
    faqs: [
      { q: "How is a turnkey price different from an estimate?", a: "A turnkey price is a commitment derived from a measured bill of quantities and rate analysis. It is only issued after drawings are sufficiently developed to measure. Any figure quoted before that stage is an indicative budget, and we label it as such." },
      { q: "I live abroad. How do I stay in control?", a: "You receive a named client manager, weekly written reports with photographs, a live dashboard in the Client Portal, scheduled video site walks and digital approval of material samples. Payments are milestone-linked and verified against site progress." },
      { q: "What happens if I change something mid-build?", a: "Changes are handled through a written change order stating cost and time impact, signed before the work proceeds. Nothing is varied verbally." },
      { q: "Do you charge for the BOQ and estimate?", a: "A preliminary budget opinion is free. A measured, rate-analysed BOQ is a professional deliverable and is charged as a fee, credited against the construction contract if we are appointed." },
    ],
    metaTitle: "Turnkey Construction Company in Pakistan | Design-Build — CONSTREX",
    metaDescription:
      "Turnkey construction in Pakistan: one contract covering design, gray structure, MEP, finishes and furnishing, with fixed pricing and weekly reporting. CONSTREX.",
  },
  {
    slug: "interior-design",
    title: "Interior Design",
    group: "Interiors",
    eyebrow: "04 — Interiors",
    summary:
      "Interiors resolved in millimetres: joinery, lighting, stone, acoustics and proportion treated as one continuous problem.",
    image: "/media/interior.jpg",
    intro: [
      "A room is not finished when it is built; it is finished when it is detailed. Our interior studio produces joinery drawings, lighting layouts, stone book-matching, acoustic treatment and furniture plans that a workshop can make without asking a question.",
      "We work from a mood and materials narrative agreed in writing, then a full drawing set, then a sample board you approve with your hands on the actual materials. Only then does fabrication begin.",
      "Restraint is the house style. We would rather give you one excellent travertine wall than five competing statements.",
    ],
    scope: [
      { title: "Space Planning", body: "Circulation, furniture zones, storage logic and sight lines resolved before a single finish is chosen." },
      { title: "Joinery Design", body: "Wardrobes, kitchens, vanities, wall panelling, doors and bespoke furniture drawn at workshop level with hardware schedules." },
      { title: "Lighting Design", body: "Layered lux calculations, circuiting, dimming scenes, facade and landscape lighting as one coordinated scheme." },
      { title: "Material & Stone Selection", body: "Stone and veneer book-matching, tile layouts, plaster and paint specification, sample boards approved physically." },
      { title: "FF&E Procurement", body: "Furniture, lighting fixtures, sanitaryware, appliances and art sourced, approved and installed under one schedule." },
      { title: "Styling & Handover", body: "Final dress, art hanging, soft furnishings and a photographic record of the completed interior." },
    ],
    deliverables: [
      "Concept mood and materials narrative",
      "Space planning and furniture layouts",
      "Reflected ceiling and lighting plan",
      "Joinery construction drawings",
      "Approved sample board and finish schedule",
      "FF&E schedule with procurement timeline",
      "Completion photography",
    ],
    indicative: [
      { label: "Design phase", value: "4 – 10 weeks per residence floor" },
    ],
    faqs: [
      { q: "Do you design interiors for an existing building?", a: "Yes. Renovation and remodelling of existing interiors is a significant part of our workload, including services upgrades and structural openings where required." },
      { q: "Can you supply furniture as well as design it?", a: "Yes. Our FF&E service covers bespoke fabrication through our workshop partners and procurement of imported items, with a single delivery and installation schedule." },
      { q: "How do you prevent the interior from looking dated?", a: "We invest proportion in joinery, lighting quality and material honesty rather than trend finishes. The palette is deliberately quiet and the detail is deliberately precise." },
    ],
    metaTitle: "Luxury Interior Design Company in Pakistan — CONSTREX (Pvt.) Ltd",
    metaDescription:
      "Luxury interior design in Pakistan: space planning, bespoke joinery, lighting design, stone selection and FF&E procurement, delivered to workshop-level drawings.",
  },
  {
    slug: "exterior-design",
    title: "Exterior & Facade",
    group: "Design",
    eyebrow: "05 — Envelope",
    summary:
      "The envelope is the building's public face and its first line of defence. We engineer both, together.",
    image: "/media/commercial.jpg",
    intro: [
      "Pakistani facades fail in predictable ways: thermal movement, water ingress at junctions, and cladding fixed without a designed substructure. We treat the envelope as an engineered assembly, not a finish applied to a frame.",
      "Shadow gap, reveal depth, coursing rhythm and joint alignment are set out on drawing and checked on site with setting-out templates. Where a line must be continuous, it is dimensioned so that it can be.",
    ],
    scope: [
      { title: "Facade Design", body: "Elevation composition, material coursing, joint layout, reveal and shadow-gap detailing, and colour specification." },
      { title: "Cladding Systems", body: "Stone, terracotta, HPL, ACP, fibre cement and metal systems on engineered substructures with designed fixings." },
      { title: "Water & Thermal Performance", body: "Sealant strategy, drip details, cavity ventilation, insulation continuity and thermal-break consideration at junctions." },
      { title: "External Works", body: "Boundary walls, gates, driveways, pergolas, water features and outdoor entertainment structures." },
      { title: "Facade Lighting", body: "Grazing, washing and accent lighting coordinated with the facade material and mounting positions resolved before cladding." },
      { title: "Mock-Up Panel", body: "A site mock-up of the proposed assembly, approved before bulk procurement." },
    ],
    deliverables: [
      "Facade elevation and coursing drawings",
      "Cladding substructure and fixing design",
      "Junction and weatherproofing details",
      "Material approval mock-up panel",
      "Facade lighting layout",
      "External works drawing set",
    ],
    faqs: [
      { q: "Can you reclad an existing building?", a: "Yes. We survey the existing structure, confirm capacity to carry the new assembly, design the substructure and phasing, and maintain occupancy where possible." },
      { q: "Why insist on a mock-up panel?", a: "Because stone and composite materials vary between batches. A mock-up confirms colour, joint, fixings and sealant before an entire elevation is procured." },
    ],
    metaTitle: "Exterior Design & Facade Engineering in Pakistan — CONSTREX",
    metaDescription:
      "Exterior design, facade engineering and cladding systems in Pakistan: coursing drawings, engineered substructures, weatherproofing details and mock-up panels.",
  },
  {
    slug: "mep",
    title: "MEP Engineering",
    group: "Engineering",
    eyebrow: "06 — Systems",
    summary:
      "Mechanical, electrical and plumbing systems designed, coordinated and commissioned — because comfort is engineered, not hoped for.",
    image: "/media/industrial.jpg",
    intro: [
      "The most common failure in Pakistani buildings is not structural; it is services. Undersized cables, uncoordinated ducting, leaking drainage chases and air conditioning installed where it could not be maintained.",
      "We design and coordinate MEP in-house alongside architecture and structure, using coordinated routing so that services do not collide with beams, and so that every valve and filter can be reached for the next twenty years.",
    ],
    scope: [
      { title: "Electrical", body: "Load calculation, distribution boards, earthing, lightning protection, cable sizing, containment, backup and solar readiness." },
      { title: "Plumbing & Drainage", body: "Water supply design, pressure calculation, drainage slopes, venting, grease and septic strategy, hydro-testing of all lines." },
      { title: "HVAC", body: "Heat-load calculation, VRV/VRF, ducted and cassette systems, chilled water where justified, duct routing and access provisions." },
      { title: "Fire & Life Safety", body: "Detection, alarm, hose reels, extinguishers, emergency lighting and egress compliance appropriate to occupancy class." },
      { title: "Solar & Energy", body: "Grid-tied photovoltaic sizing, net-metering documentation, hot-water systems and envelope-driven load reduction." },
      { title: "Testing & Commissioning", body: "Methodical testing of every circuit, line and system, with a signed commissioning record and O&M manual." },
    ],
    deliverables: [
      "Electrical layout and single-line diagram",
      "Plumbing and drainage layouts with sizing",
      "HVAC layout with heat-load calculation",
      "Fire safety layout",
      "Coordinated services routing drawing",
      "Testing and commissioning records",
      "O&M manual and warranties",
    ],
    faqs: [
      { q: "Can you install a solar system during construction?", a: "Yes, and it is far cheaper to design it in than retrofit. We size the structure, conduit route, DB space and metering position during construction." },
      { q: "Do you coordinate with other consultants?", a: "Yes. We issue and receive coordinated drawings, attend design workshops and take responsibility for interfaces." },
    ],
    metaTitle: "MEP Services Company in Pakistan | Mechanical, Electrical & Plumbing — CONSTREX",
    metaDescription:
      "MEP engineering services in Pakistan: electrical design, plumbing, HVAC, fire safety, solar and commissioning, coordinated with architecture and structure.",
  },
  {
    slug: "landscape",
    title: "Landscape Design",
    group: "Design",
    eyebrow: "07 — Ground",
    summary:
      "Grounds designed as rooms: level changes, water, shade and planting composed with the same discipline as the interior.",
    image: "/media/landscape.jpg",
    intro: [
      "A landscape is the only part of a project that improves with time, provided it is designed for the climate it will live in. We plant for Islamabad's winters and Karachi's salt air, not for a nursery catalogue photograph.",
      "Our landscape work covers grading, hardscape, water, lighting and planting as one scheme, with irrigation and drainage resolved from the outset rather than repaired after the first monsoon.",
    ],
    scope: [
      { title: "Master Planning", body: "Zoning, circulation, privacy layers, level strategy and the relationship between house, garden and boundary." },
      { title: "Hardscape", body: "Paving patterns, edging, steps, retaining structures, pergolas and outdoor kitchens drawn to setting-out." },
      { title: "Water Features", body: "Pools, rills, reflecting basins and fountains with filtration, safety, waterproofing and service access designed in." },
      { title: "Planting Design", body: "Species selected for climate, water demand, mature size, seasonal interest and maintenance realism." },
      { title: "Irrigation & Drainage", body: "Zoned drip and pop-up irrigation, rainwater harvesting and storm-water disposal to prevent ponding and seepage." },
      { title: "Garden Lighting", body: "Low-glare, layered external lighting on controlled circuits for evening use and security." },
    ],
    deliverables: [
      "Landscape master plan",
      "Setting-out and grading drawing",
      "Hardscape detail package",
      "Planting plan with species schedule",
      "Irrigation and drainage layout",
      "Garden lighting plan",
    ],
    faqs: [
      { q: "Do you maintain the garden after handover?", a: "We offer a scheduled establishment and maintenance programme for the first growing season, which is when most planting either establishes or fails." },
    ],
    metaTitle: "Landscape Design & Architecture in Pakistan — CONSTREX",
    metaDescription:
      "Landscape design in Pakistan: master planning, hardscape, pools and water features, climate-appropriate planting, irrigation and garden lighting.",
  },
  {
    slug: "smart-homes",
    title: "Smart Homes",
    group: "Engineering",
    eyebrow: "08 — Intelligence",
    summary:
      "Automation that disappears: lighting scenes, climate, access, cameras and multi-room audio controlled from one calm interface.",
    image: "/media/villa-night.jpg",
    intro: [
      "The best smart home is the one nobody notices. No wall of mystery switches, no app for each device, no system that fails when the internet does.",
      "We design and commission structured cabling and a control layer that continues to work locally, with a physical override for every critical function. Systems are documented so that any competent technician can service them in ten years.",
    ],
    scope: [
      { title: "Structured Cabling", body: "A designed backbone — conduits, containment, panel locations and capacity for future expansion." },
      { title: "Lighting & Scenes", body: "Dimming, circuit grouping, scene programming and astronomical time-clock automation." },
      { title: "Climate Control", body: "Zoned temperature control with scheduling, occupancy logic and remote access." },
      { title: "Security & Access", body: "Cameras, video door entry, motion detection, perimeter protection and smart locks with fail-safe operation." },
      { title: "Multi-Room Audio & AV", body: "Distributed audio, hidden cinema, control system programming and rack builds." },
      { title: "Documentation & Training", body: "As-installed wiring schedules, system credentials handover and user training for the household." },
    ],
    deliverables: [
      "Smart home design brief and architecture",
      "Structured cabling layout",
      "Device schedule and control programming",
      "As-installed documentation",
      "User training session",
    ],
    faqs: [
      { q: "Can a smart system be added to an existing house?", a: "Largely yes, using wireless control layers. Lighting circuits with physical switching are the main constraint; we survey and report honestly on what is achievable." },
      { q: "What if the internet goes down?", a: "Critical control logic runs locally on the hub. Wide-area access is lost, but the house keeps working." },
    ],
    metaTitle: "Smart Home Automation & Installation in Pakistan — CONSTREX",
    metaDescription:
      "Smart home solutions in Pakistan: structured cabling, lighting scenes, climate control, security, multi-room audio and full as-installed documentation.",
  },
  {
    slug: "luxury-furnishing",
    title: "Luxury Furnishing",
    group: "Interiors",
    eyebrow: "09 — Finish",
    summary:
      "The final two percent that people remember: bespoke furniture, rugs, art, linens and objects, curated and installed.",
    image: "/media/material-detail.jpg",
    intro: [
      "Furnishing is where most projects quietly lose their coherence. Pieces arrive one by one, each reasonable alone, together a compromise.",
      "We curate and procure the complete furnishing of a residence or suite as a single scheme — bespoke fabrication, imported pieces, rugs, art, lighting, tableware and linens — installed in one operation and photographed complete.",
    ],
    scope: [
      { title: "Bespoke Fabrication", body: "Upholstery, case goods, dining and console tables made to drawing by vetted workshops with approved prototypes." },
      { title: "Curated Procurement", body: "Sourcing from established brands and makers, with comparative pricing and physical sample approval." },
      { title: "Rugs, Textiles & Art", body: "Hand-knotted rugs, drapery, linens and art placement as a composed scheme, not an accumulation." },
      { title: "Logistics & Installation", body: "White-glove delivery, assembly, hanging, dressing and final styling in a single coordinated installation." },
      { title: "Inventory & Care", body: "A furnished inventory with care instructions, supplier warranties and replacement references." },
    ],
    deliverables: [
      "Furnishing concept and layout",
      "Bespoke fabrication drawings",
      "Procurement schedule with lead times",
      "Installation plan",
      "Furnished inventory and care guide",
    ],
    faqs: [
      { q: "Can you furnish a property for rental or hospitality use?", a: "Yes, with specification adjusted for durability, fire performance and replacement cycles." },
    ],
    metaTitle: "Luxury Furnishing & Bespoke Furniture in Pakistan — CONSTREX",
    metaDescription:
      "Luxury furnishing services in Pakistan: bespoke furniture fabrication, curated procurement, rugs, art and textiles, installed as a single scheme.",
  },
  {
    slug: "construction-consultancy",
    title: "Construction Consultancy",
    group: "Advisory",
    eyebrow: "10 — Advice",
    summary:
      "Independent technical advice before you commit capital: feasibility, drawing review, cost sanity-check and risk.",
    image: "/media/engineers.jpg",
    intro: [
      "The most valuable work we do sometimes prevents a project. An independent review that exposes an unbuildable detail, an unpriced risk or a structural compromise before signature is worth more than any construction contract.",
      "We act as an independent technical adviser to owners, investors, lenders and institutions — including when another contractor is building.",
    ],
    scope: [
      { title: "Feasibility Studies", body: "Technical and financial viability, permissible envelope, indicative cost and programme risk before land commitment." },
      { title: "Drawing & Design Review", body: "Constructability, coordination and compliance review of drawings prepared by others." },
      { title: "Cost Verification", body: "Independent checking of quotations and BOQs prepared by other parties, with itemised observations." },
      { title: "Technical Due Diligence", body: "Pre-acquisition building condition survey and latent defect assessment." },
      { title: "Contract Advice", body: "Contract form guidance, payment mechanism, variations, and obligations of each party." },
      { title: "Dispute Support", body: "Factual technical records, delay analysis and independent reporting." },
    ],
    deliverables: [
      "Feasibility report with cost and programme indication",
      "Drawing review schedule of observations",
      "Cost verification opinion",
      "Condition survey report",
      "Contract advice note",
    ],
    faqs: [
      { q: "Is consultancy separate from construction?", a: "Yes, and where independence matters we can act solely as adviser with no construction interest in the project." },
    ],
    metaTitle: "Construction Consultancy in Pakistan | Independent Advice — CONSTREX",
    metaDescription:
      "Independent construction consultancy in Pakistan: feasibility studies, drawing review, cost verification, technical due diligence and contract advice.",
  },
  {
    slug: "project-management",
    title: "Project Management",
    group: "Advisory",
    eyebrow: "11 — Control",
    summary:
      "Owner's representative services: programme, cost, quality, safety and contractor performance managed on your behalf.",
    image: "/media/commercial.jpg",
    intro: [
      "When a client appoints multiple contractors, someone must hold the whole. Our project managers represent the owner's interest exclusively — controlling programme, cost, quality and interface risk across every party on site.",
      "Reporting is factual and weekly. Decisions are recorded. Variations are costed before approval. Nothing is left to a conversation.",
    ],
    scope: [
      { title: "Programme Control", body: "Baseline programme, critical-path analysis, lookahead planning and delay impact assessment." },
      { title: "Cost Control", body: "Budget setting, cash-flow forecast, valuation verification, variation control and final account negotiation." },
      { title: "Quality Assurance", body: "Inspection and test plans, hold points, witnessed tests and non-conformance tracking to closure." },
      { title: "Safety & Compliance", body: "Site safety standards, statutory compliance and documentation for audits and approvals." },
      { title: "Interface Management", body: "Coordation between architect, structural engineer, MEP consultants, contractors and specialist suppliers." },
      { title: "Reporting", body: "Weekly written progress reports with photography, monthly cost reconciliation and a decision log." },
    ],
    deliverables: [
      "Project execution plan",
      "Baseline and updated programmes",
      "Cost report and cash-flow forecast",
      "Inspection and test plans",
      "Weekly progress and monthly cost reports",
      "Final account and handover documentation",
    ],
    faqs: [
      { q: "Do you also act as contractor?", a: "We are transparent about which role we hold on a project. Where we are the contractor we do not simultaneously act as independent project manager for the owner." },
    ],
    metaTitle: "Construction Project Management Services in Pakistan — CONSTREX",
    metaDescription:
      "Construction project management in Pakistan: programme control, cost control, quality assurance, safety compliance and owner's representative services.",
  },
];

export const sectors = [
  {
    slug: "residential",
    title: "Residential",
    eyebrow: "Sector",
    image: "/media/villa-night.jpg",
    summary: "Private villas, farmhouses, townhouses and family estates built for a generation of use.",
    intro: [
      "A private residence is the most personal thing we build. Our residential practice is organised around one premise: the family will change, the house must absorb it.",
      "We design for privacy, for gathering, for servants' circulation that does not cross the formal route, for guests who arrive unannounced, for the downstairs bedroom that will eventually be needed, and for the terrace that is used eleven months a year.",
    ],
    scope: [
      { title: "Villas & Estates", body: "Large private residences on 1-kanal to 2-acre plots, with full design, engineering and turnkey delivery." },
      { title: "Farmhouses", body: "Weekend and agricultural properties with bore water, septic, generators and remote monitoring built in." },
      { title: "Townhouses & Builder Floors", body: "Efficient repeated typologies detailed to a higher standard than the market default." },
      { title: "Renovation & Extension", body: "Structural assessment, remodelling and services upgrade of existing homes." },
      { title: "Overseas Pakistani Protocol", body: "Remote approvals, escrow-aligned milestone payments and verified photographic reporting." },
    ],
    faqs: [
      { q: "Can you build while I am outside Pakistan?", a: "Yes. We regularly deliver for overseas clients. You receive a named client manager, weekly written reports with photographs, a live dashboard, scheduled video walks and milestone-linked payments." },
      { q: "How long does a 1-kanal villa take?", a: "As a guide, design and approvals take three to six months and construction twelve to twenty months depending on specification, basement and finishes. We issue a programme, not a promise." },
    ],
    metaTitle: "Luxury Home & Villa Construction in Pakistan — CONSTREX",
    metaDescription:
      "Luxury residential construction in Pakistan: villas, farmhouses, townhouses, renovations and turnkey delivery for resident and overseas Pakistani clients.",
  },
  {
    slug: "commercial",
    title: "Commercial",
    eyebrow: "Sector",
    image: "/media/commercial.jpg",
    summary: "Offices, retail, hospitality and mixed-use built to programme, to budget and to income.",
    intro: [
      "Commercial buildings are underwritten by numbers, so we build to them. Lease depth, floor-plate efficiency, service core ratio, energy cost per square foot and handover date are design parameters, not afterthoughts.",
      "We work with owners, developers and tenants to deliver buildings that let quickly, operate cheaply and age well.",
    ],
    scope: [
      { title: "Corporate Offices", body: "Headquarters and workplace fit-outs with raised floors, containment, acoustic treatment and BMS integration." },
      { title: "Retail & Showrooms", body: "Front-of-house impact with back-of-house efficiency, delivered to brand standards." },
      { title: "Hospitality", body: "Hotels, guest houses and restaurants with kitchen design, ventilation, acoustic separation and durable specification." },
      { title: "Healthcare & Education", body: "Clinics, hospitals and schools with infection control, egress, ventilation and robust finishes." },
      { title: "Mixed-Use", body: "Vertical and horizontal mixed-use schemes with separated cores, services and access." },
    ],
    faqs: [
      { q: "Can you deliver a fit-out while our office stays occupied?", a: "Yes, with phased sequencing, dust and noise containment, out-of-hours working and life-safety maintained at all times." },
    ],
    metaTitle: "Commercial Construction Company in Pakistan — CONSTREX",
    metaDescription:
      "Commercial construction in Pakistan: corporate offices, retail, hospitality, healthcare, education and mixed-use development delivered to programme.",
  },
  {
    slug: "industrial",
    title: "Industrial",
    eyebrow: "Sector",
    image: "/media/industrial.jpg",
    summary: "Warehouses, factories and logistics facilities engineered for span, load, throughput and uptime.",
    intro: [
      "Industrial buildings are engineering problems with a roof on. Clear span, floor flatness, point loads, crane capacity, dust control and power density determine whether a facility works.",
      "We deliver long-span steel and RCC industrial facilities with the services, fire safety and maintenance access required for continuous operation.",
    ],
    scope: [
      { title: "Warehousing & Logistics", body: "Long-span sheds, dock levellers, FM2-class floors, fire compartments and high-bay lighting." },
      { title: "Manufacturing Facilities", body: "Process-driven layouts, heavy foundations, utilities, compressed air, extraction and effluent strategy." },
      { title: "Cold Storage", body: "Insulated envelope, vapour barriers, refrigeration plant and thermal-break detailing." },
      { title: "Plant Utilities", body: "Substations, generators, water treatment, boiler and compressed-air infrastructure." },
      { title: "Industrial Safety", body: "Fire detection and suppression, egress, hazardous-area classification and compliance documentation." },
    ],
    faqs: [
      { q: "Do you handle industrial MEP and utilities?", a: "Yes — power distribution, water, effluent, compressed air, extraction and fire systems are designed and commissioned by our engineering team." },
    ],
    metaTitle: "Industrial Construction & Warehouses in Pakistan — CONSTREX",
    metaDescription:
      "Industrial construction in Pakistan: warehouses, manufacturing facilities, cold storage and plant utilities engineered for span, load and uptime.",
  },
  {
    slug: "infrastructure",
    title: "Infrastructure",
    eyebrow: "Sector",
    image: "/media/landscape.jpg",
    summary: "Society development, roads, utilities and public realm that make land viable and liveable.",
    intro: [
      "Infrastructure is the difference between land and an address. We develop the roads, drainage, water, sewerage, electrification and public realm that allow housing societies and campuses to function.",
      "Work is executed against setting-out surveys and levels, with material testing and compaction records retained for the developer's file.",
    ],
    scope: [
      { title: "Housing Society Development", body: "Road networks, levels, storm-water strategy, street lighting and entrance infrastructure." },
      { title: "Roads & Pavements", body: "Sub-base, base course and wearing course construction with layer compaction testing." },
      { title: "Water & Sewerage", body: "Supply networks, overhead and underground reservoirs, pumping stations, sewerage and treatment." },
      { title: "Electrification", body: "Underground and overhead distribution, street lighting and substation works." },
      { title: "Public Realm", body: "Parks, pathways, boundary treatments, signage and street furniture." },
    ],
    faqs: [
      { q: "Do you work with government and development authorities?", a: "We welcome public-sector and authority-led enquiries and can participate in open tenders through our Tender Portal. Registration and prequalification documents are provided on request." },
    ],
    metaTitle: "Infrastructure Development Company in Pakistan — CONSTREX",
    metaDescription:
      "Infrastructure development in Pakistan: housing society roads, water and sewerage networks, electrification and public realm construction.",
  },
] as const;

/* ---------- Renovation ---------- */
export const renovationService = {
  slug: "renovation",
  title: "Renovation & Remodelling",
  eyebrow: "12 — Renewal",
  image: "/media/interior.jpg",
  summary: "Existing buildings assessed, re-planned and rebuilt to a standard higher than their original.",
  intro: [
    "Renovation is more demanding than new build. Nothing is where the drawing says it is, and every opening reveals a decision made forty years ago.",
    "We begin with structural assessment and a survey of existing services, then re-plan the property around how the family lives now — and deliver it with the same documentation and quality control as a new building.",
  ],
  scope: [
    { title: "Structural Assessment", body: "Condition survey of existing frame, foundations and slabs with a safe intervention strategy." },
    { title: "Re-Planning", body: "Reconfigured layouts that improve light, circulation and services without unnecessary demolition." },
    { title: "Services Replacement", body: "Full electrical, plumbing and HVAC renewal to current standards, tested and certified." },
    { title: "Facade Renewal", body: "Recladding, re-pointing, waterproofing and thermal improvement of the existing envelope." },
    { title: "Seismic & Safety Upgrades", body: "Strengthening and egress improvements where existing construction falls short." },
  ],
  metaTitle: "Home Renovation & Remodelling Services in Pakistan — CONSTREX",
  metaDescription:
    "Renovation and remodelling in Pakistan: structural assessment, re-planning, full services renewal and facade renewal of existing buildings.",
} as const;

/* ---------- Project profiles (illustrative) ---------- */
export const projectProfiles = [
  {
    slug: "margalla-ridge-residence",
    title: "Margalla Ridge Residence",
    location: "Islamabad",
    segment: "Residential",
    scope: "Architecture · Structure · Turnkey",
    year: "Illustrative profile",
    image: "/media/hero-facade.jpg",
    area: "14,800 sq ft covered",
    narrative:
      "A hillside residence organised as two offset volumes: a stone base that anchors to the slope and a floating upper bar that turns to the ridge line. Deep reveals on the west face control afternoon gain while the north elevation opens completely to the view.",
    highlights: [
      "Cantilevered upper volume on a transferred structural frame",
      "Rainwater harvesting and greywater reuse for landscape irrigation",
      "Grid-tied solar array sized to offset common-area and HVAC load",
      "Rooftop thermal break and continuous envelope insulation",
    ],
  },
  {
    slug: "gulberg-commercial-plaza",
    title: "Gulberg Commercial Plaza",
    location: "Islamabad",
    segment: "Commercial",
    scope: "Structure · MEP · Facade",
    year: "Illustrative profile",
    image: "/media/commercial.jpg",
    area: "62,000 sq ft",
    narrative:
      "A nine-level commercial building on Main Boulevard with a lease depth planned for flexible subdivision, a service core positioned to maximise lettable plate, and a unitised facade with integrated shading on the west elevation.",
    highlights: [
      "Floor plate efficiency optimised for subdivision into two or four tenancies",
      "Rainwater harvesting and condensate recovery for cooling towers",
      "Fire compartmentation and dual egress strategy",
      "Standby generation and full BMS integration",
    ],
  },
  {
    slug: "chora-farmhouse-estate",
    title: "Chora Farmhouse Estate",
    location: "Islamabad",
    segment: "Residential",
    scope: "Turnkey · Landscape",
    year: "Illustrative profile",
    image: "/media/villa-night.jpg",
    area: "2.1 acres",
    narrative:
      "A weekend estate arranged around a sequence of courts: arrival, water, and garden. Built with local stone, deep verandahs and a planting scheme selected for summer survivability without irrigation beyond harvested rainwater.",
    highlights: [
      "Bore water treatment and full on-site sewerage",
      "Indigenous planting scheme with zoned drip irrigation",
      "Outdoor kitchen, pool and shaded majlis court",
      "Remote monitoring of pumps, tanks and security",
    ],
  },
  {
    slug: "logistics-hub-sundar",
    title: "Sundar Logistics Hub",
    location: "Lahore",
    segment: "Industrial",
    scope: "Design-Build",
    year: "Illustrative profile",
    image: "/media/industrial.jpg",
    area: "180,000 sq ft",
    narrative:
      "A long-span distribution facility with a 42-metre clear span, FM2 floor flatness for high-bay racking, dock-and-level access on two elevations, and a fire strategy that permits racking reconfiguration without redesign.",
    highlights: [
      "42 m clear span steel portal frame",
      "FM2 floor flatness with joint-free large-bay pours",
      "Fire compartmentation and ESFR suppression provision",
      " Rooftop solar pre-engineering for phased installation",
    ],
  },
  {
    slug: "dha-basement-villa",
    title: "Basement Villa, DHA Phase 6",
    location: "Lahore",
    segment: "Residential",
    scope: "Gray Structure · Interiors",
    year: "Illustrative profile",
    image: "/media/gray-structure.jpg",
    area: "11,200 sq ft covered",
    narrative:
      "A full-basement residence on a high water table. Raft foundation with perimeter waterproofing, positive-side tanking, a dewatering programme during construction, and a basement converted to a wellness and entertainment level.",
    highlights: [
      "Raft foundation designed for uplift condition",
      "Positive-side basement tanking with cavity drainage",
      "Mechanical ventilation and dehumidification strategy",
      "Acoustic separation between wellness level and bedrooms above",
    ],
  },
  {
    slug: "clifton-penthouse-interior",
    title: "Clifton Penthouse Interior",
    location: "Karachi",
    segment: "Interior",
    scope: "Interior · Furnishing",
    year: "Illustrative profile",
    image: "/media/interior.jpg",
    area: "6,400 sq ft",
    narrative:
      "A full interior remodelling of a sea-facing penthouse: services renewed, partitions re-planned, and a material palette of honed travertine, brushed brass and stained oak chosen to hold its composure in coastal air.",
    highlights: [
      "Marine-grade specification for coastal corrosion resistance",
      "Fully renewed electrical and plumbing systems",
      "Bespoke joinery throughout, fabricated to workshop drawings",
      "Layered lighting with scene programming",
    ],
  },
] as const;

export const gallerySets = [
  { title: "Structure", image: "/media/gray-structure.jpg", caption: "Column reinforcement inspected and logged before pour" },
  { title: "Envelope", image: "/media/hero-facade.jpg", caption: "Reveal depth and coursing set out to drawing" },
  { title: "Interior", image: "/media/interior.jpg", caption: "Book-matched travertine with brushed brass reveal" },
  { title: "Landscape", image: "/media/landscape.jpg", caption: "Granitage gravel, rill and cypress — low water demand" },
  { title: "Night", image: "/media/villa-night.jpg", caption: "Layered external lighting on astronomical control" },
  { title: "Material", image: "/media/material-detail.jpg", caption: "Approved sample board — nothing ordered before sign-off" },
  { title: "Industrial", image: "/media/industrial.jpg", caption: "Long-span frame with clerestory daylight" },
  { title: "Team", image: "/media/engineers.jpg", caption: "Drawing-led site coordination, weekly" },
] as const;

/* ---------- Process ---------- */
export const processStages = [
  { n: "01", title: "Enquiry & Qualification", body: "A structured conversation about your plot, your ambition, your budget band and your timeline. We tell you honestly whether we are the right firm.", duration: "1 – 3 days" },
  { n: "02", title: "Site & Feasibility", body: "Site visit, survey, soil and access review, permissible envelope study and an indicative cost opinion before you commit to design fees.", duration: "1 – 2 weeks" },
  { n: "03", title: "Design & Approvals", body: "Concept, design development and municipal submission. Materials and systems selected and priced as the design resolves.", duration: "6 – 12 weeks" },
  { n: "04", title: "BOQ & Contract", body: "A measured, rate-analysed bill of quantities. A written contract with scope, exclusions, programme, payment milestones and defects liability.", duration: "2 – 4 weeks" },
  { n: "05", title: "Mobilisation", body: "Site setup, safety induction, setting-out survey, material approvals, long-lead procurement launched on day one.", duration: "1 – 2 weeks" },
  { n: "06", title: "Structure", body: "Excavation, foundations, frame, slabs and blockwork, with hold-point inspections, cube testing and photographic records at every pour.", duration: "6 – 12 months" },
  { n: "07", title: "Services & Finishes", body: "MEP first fix, plaster, waterproofing, tiling, stone, joinery, painting and second fix, with sample approval at each stage.", duration: "4 – 8 months" },
  { n: "08", title: "Commissioning & Snagging", body: "System testing, joint inspection, itemised snag list closed in writing before handover is accepted.", duration: "2 – 4 weeks" },
  { n: "09", title: "Handover & Aftercare", body: "As-built drawings, O&M manuals, warranties, keys, and a scheduled defects liability visit at ninety days.", duration: "12 months" },
] as const;

/* ---------- Team (roles, not invented individuals) ---------- */
export const leadershipStructure = [
  { role: "Chief Executive", remit: "Client relationships, governance and final accountability for every contract CONSTREX signs.", report: "Reports to the Board of Directors." },
  { role: "Design Director", remit: "Architectural direction across all projects. Single point of design authority from concept to detail.", report: "Leads the architecture and interior studios." },
  { role: "Director of Engineering", remit: "Structural and MEP engineering standards, peer review and technical sign-off.", report: "Leads structural and MEP engineering." },
  { role: "Construction Director", remit: "Site delivery, programme, safety and trade performance across all active projects.", report: "Leads site management and supervision." },
  { role: "Head of Cost & Contracts", remit: "BOQ production, rate analysis, procurement strategy, valuations and final accounts.", report: "Leads quantity surveying and procurement." },
  { role: "Head of Quality & Compliance", remit: "Inspection and test plans, hold points, non-conformance and statutory compliance.", report: "Independent of site delivery." },
  { role: "Client Relations Lead", remit: "Named point of contact for every client, including overseas clients across time zones.", report: "Owns reporting cadence and escalations." },
] as const;

/* ---------- FAQ ---------- */
export const generalFaqs = [
  { q: "Where does CONSTREX work?", a: "We are based in Gulberg Greens, Islamabad, and undertake projects in Islamabad, Rawalpindi, Lahore and other cities by arrangement. Projects outside these cities are considered where programme and supervision can be resourced properly." },
  { q: "What does construction cost per square foot in Pakistan?", a: "Rates vary by city, specification and year. Indicative ranges are published on our Cost Estimation page and in the AI Cost Estimator, and are clearly labelled as indicative. A reliable figure requires drawings and a measured BOQ." },
  { q: "How do you protect against cost escalation?", a: "We fix rates where the market allows, buy long-lead materials early, hold a stated contingency, and report cost position monthly. Where escalation is unavoidable, it is evidenced, not asserted." },
  { q: "Can you work with my own architect or structural engineer?", a: "Yes. We begin with a constructability and coordination review so that conflicts are resolved before construction. We will not build from drawings we have not reviewed." },
  { q: "What contract terms do you use?", a: "A written contract stating scope and exclusions, contract sum, programme, payment milestones linked to verified progress, variation procedure, insurance, defects liability and dispute resolution." },
  { q: "How are payments structured?", a: "Milestone-linked and verified against measured progress. We do not require large advances; the schedule follows actual value delivered to site." },
  { q: "Are you insured?", a: "Contractor's all-risk and third-party liability cover are carried on CONSTREX projects. Clients should verify cover and limits applicable to their contract at appointment — [placeholder: confirm current policy values]." },
  { q: "How do I start?", a: "Send an enquiry through Contact or the Cost Estimator. We respond within one business day with a proposed call and, if appropriate, a site visit." },
] as const;

/* ---------- Journal / Knowledge ---------- */
export const journal = [
  {
    slug: "gray-structure-quality-checklist",
    title: "The Gray Structure Checklist: twelve things to verify before concrete is poured",
    category: "Technical",
    excerpt: "Reinforcement you will never see again determines the next fifty years. This is what should be checked, and photographed, before every pour.",
    author: "CONSTREX Engineering",
    readMinutes: 9,
    cover: "/media/gray-structure.jpg",
    body: [
      "Concrete is the most unforgiving material on a Pakistani site. Once it has set, an error inside it is permanent, invisible and expensive. The only protection is inspection before the pour, documented in photographs that are issued to the client and filed.",
      "This is the checklist our engineers work through at every hold point.",
      "**1. Drawing on site.** The signed structural drawing, at the correct revision, physically present. Not a memory of it, not a sketch on a piece of shuttering ply.",
      "**2. Bar diameter and grade.** Every bar checked against the schedule. Substitution of a smaller diameter is the single most common structural fraud in residential construction.",
      "**3. Spacing.** Measured with a tape at several locations, not judged by eye. Spacing drift of 25 mm across a slab is a real loss of capacity.",
      "**4. Cover blocks.** Present, correctly sized, and spaced closely enough that the cage cannot shift during the pour. Cover is what protects steel from corrosion for the life of the building.",
      "**5. Development length and laps.** Lapped at the correct stagger, not clustered at one section where a weakness is created.",
      "**6. Chairs and spacers for top steel.** In slabs, top steel is routinely stood on and displaced. Chairs must be installed and remain in place until the pour is complete.",
      "**7. Formwork adequacy.** Shuttering must be clean, sealed, braced and propped to design. A bowed shutter produces a slab that is thinner than drawn.",
      "**8. Level and profile.**Slab thickness verified at multiple points against the drawing. A 25 mm loss of thickness across a large slab is a significant reduction in strength.",
      "**9. Embedded services.** Electrical conduits, sleeves and drain pipes coordinated and secured before the pour. Chasing a hardened slab to retrieve a forgotten sleeve weakens it.",
      "**10. Mix and water.** Batched to the specified mix with controlled water. Adding water on site to make placing easier destroys the strength you paid for.",
      "**11. Cube samples.** Taken per pour, per mix, cured correctly and tested at the stated age. Results issued to the client.",
      "**12. Pre-concealment record.**Photographs of the assembled reinforcement from every bay, filed and issued before concrete arrives.",
      "None of this is exotic. All of it is skipped, routinely, on sites where nobody is watching. Our position is simple: if it is worth burying, it is worth photographing.",
    ],
  },
  {
    slug: "what-construction-costs-in-pakistan",
    title: "What construction actually costs in Pakistan — and why every square-foot rate you are quoted is wrong",
    category: "Cost",
    excerpt: "A square-foot rate is a marketing number. Here is what sits behind it, and how to think about budget before you have drawings.",
    author: "CONSTREX Cost & Contracts",
    readMinutes: 11,
    cover: "/media/material-detail.jpg",
    body: [
      "Every prospective client asks the same question first: what is the rate per square foot? It is a reasonable question and it produces unreliable answers, because a square-foot rate aggregates dozens of decisions that have not yet been made.",
      "**What a rate hides.** Basement or no basement. Imported or local sanitaryware. Stone cladding or paint. VRF air conditioning or splits. A lift. A solar array. A boundary wall and gate. Landscaping. Smart automation. Each of these can move the total by more than the entire fee you are negotiating.",
      "**Why rates move.** Cement, steel, labour and fuel are the primary drivers and all four are volatile. A rate quoted in January and a rate quoted in August may describe the same building at materially different prices. Any rate older than one season should be treated as historical.",
      "**What is more useful than a rate.** A budget model built from your actual decisions: covered area by level, structural form, specification band for each finish family, services scope, external works and contingency. It takes an hour to build and it tells you where your money goes.",
      "**Contingency is not padding.** On a well-documented new build, five to eight percent is reasonable. On a renovation, ten to fifteen. On a project with unresolved design, more. If a contractor tells you contingency is unnecessary, that is a statement about their estimating, not about your risk.",
      "**How we price.** We do not issue a firm figure until drawings can be measured. Before that, we give an indicative range and label it as one. Then we produce a bill of quantities: measured, rate-analysed, with quantities and unit rates visible to you, so that you can challenge any line.",
      "**The honest position.** Anybody who gives you a confident square-foot rate over the phone is either guessing or hoping. Neither is a basis for the largest financial commitment of your life.",
    ],
  },
  {
    slug: "overseas-pakistani-build-guide",
    title: "Building in Pakistan while living abroad: a protocol that protects you",
    category: "Guides",
    excerpt: "Distance does not cause failed projects; unverifiable reporting does. Here is the system we use for overseas clients.",
    author: "CONSTREX Client Relations",
    readMinutes: 8,
    cover: "/media/villa-night.jpg",
    body: [
      "Most overseas Pakistani building stories share one feature: the client could not see. Decisions were relayed by phone, payments were requested urgently, and by the time anyone visited, the money was in the structure.",
      "**Named accountability.** One client manager owns your account. Not a general inbox, not whoever answers. You have a name, a direct line and a time zone commitment.",
      "**Written reporting.** A weekly report: progress against programme, photographs of the week's work, materials received, labour strength, issues and decisions required. Written, because verbal reporting cannot be audited.",
      "**Verified milestones.** Payments are released against measured, photographed progress that you can see. Where a third-party engineer is appointed by you, we welcome their verification.",
      "**Digital approvals.** Material samples, shop drawings and finishes are approved through the Client Portal with a timestamped record.",
      "**Escrow and staged funding.** We work with milestone-aligned funding structures and can accommodate escrow arrangements through your bank.",
      "**Independent verification.** You are entitled to appoint your own engineer or quantity surveyor at any stage. A contractor who resists independent verification is telling you something.",
      "**The principle.** Every claim should be evidenced, every decision recorded, and every rupee traceable to work in the ground. If a contractor cannot operate that way, distance is the least of your problems.",
    ],
  },
  {
    slug: "why-buildings-leak",
    title: "Why buildings leak: waterproofing failures and how to prevent them",
    category: "Technical",
    excerpt: "Roofs, basements and bathrooms fail at junctions, not in the middle of a membrane. Detailing is everything.",
    author: "CONSTREX Engineering",
    readMinutes: 7,
    cover: "/media/hero-facade.jpg",
    body: [
      "Water does not penetrate a membrane; it penetrates a joint, a corner, a penetration, a termination. Almost every leak in Pakistani construction is a detailing failure or a workmanship failure at an interface.",
      "**Roofs.** Falls must be designed so water travels to an outlet, not ponds. Upstands must be tall enough above finished level. Outlets must be sized for monsoon intensity and kept clear. The most common failure is a fall that was never set out and water that stands.",
      "**Basements.** On a high water table, water is under pressure and will find any defect. Positive-side waterproofing, a continuous membrane, protected during backfilling, with drainage and pumping provision, is the only durable approach.",
      "**Bathrooms and kitchens.** Falls to the floor drain, waterproofing taken up the walls behind tiles, and sealed penetrations around pipes. The pipe penetration is where leaks begin.",
      "**Terraces and balconies.** Door thresholds must be detailed so water cannot cross into the interior. A threshold detail drawn at 1:5 prevents a recurring repair.",
      "**Testing.** Every waterproofed area should be flood-tested before finishes are applied. It costs an afternoon and it is the only proof that matters.",
      "**Our standard.** Waterproofing details are drawn, not described. Each application is inspected and flood-tested, and the record is issued to the client before the next trade covers it.",
    ],
  },
  {
    slug: "choosing-a-contractor",
    title: "Twelve questions to ask before you sign a construction contract",
    category: "Guides",
    excerpt: "A short, uncomfortable checklist. The answers will tell you more than any brochure.",
    author: "CONSTREX Consultancy",
    readMinutes: 6,
    cover: "/media/engineers.jpg",
    body: [
      "1. May I see a bill of quantities from a completed project, with rates? 2. May I visit two projects under construction, unannounced? 3. Who is the engineer of record and may I see their signature on my drawings? 4. What exactly is excluded from this price? 5. What is your variation procedure, in writing? 6. How is progress measured before payment is requested? 7. What inspection hold points will I be invited to? 8. What is your safety standard on site? 9. What insurance do you carry, and what are the limits? 10. What defects liability do you offer, and for how long? 11. Who is my named point of contact for the duration? 12. What happens if you fall behind programme?",
      "A competent contractor answers all twelve without hesitation, because they answer them every day. Hesitation on questions four, five and six is the sound of a project that will cost more than you were told.",
      "We publish these questions deliberately. We would rather be measured against a hard standard than selected on a brochure.",
    ],
  },
  {
    slug: "materials-that-age-well",
    title: "Materials that age well in Pakistani conditions",
    category: "Design",
    excerpt: "Sun, monsoon, dust and salt filter every material choice. These are the ones that improve with time.",
    author: "CONSTREX Design Studio",
    readMinutes: 8,
    cover: "/media/landscape.jpg",
    body: [
      "Fashion in architecture is expensive, because it dates. Material honesty is cheap, because it patinates. In Pakistani conditions — intense UV, monsoon, airborne dust, and salt air in coastal cities — some materials behave better than others.",
      "**Stone.** Granite, quartzite and dense limestone hold up well. Softer limestones and sandstones weather gracefully if detailed with drips and protected from standing water. Book-matching is a luxury; coursing discipline is a necessity.",
      "**Brass and bronze.** Unlacquered brass develops a patina that most people prefer to the new finish. It is the correct metal for hardware in a house intended to last.",
      "**Plaster and lime.** Mineral finishes breathe and move with the building. They tolerate the climate better than thin polymer coatings, which can blister under strong sun.",
      "**Timber.** External timber requires species selection, finishing and maintenance. Internally, oak and walnut age beautifully; veneer quality is where money is wasted or well spent.",
      "**Metals.** Coastal projects require marine-grade stainless and isolation between dissimilar metals to prevent galvanic corrosion. This detail is missed constantly.",
      "**Concrete.** Well-placed, well-cured concrete with adequate cover lasts generations. Poorly placed concrete begins deteriorating in a decade. The material is not the variable; the supervision is.",
      "The lesson is consistent: choose materials you can maintain, and detail them so water leaves quickly.",
    ],
  },
] as const;

export const knowledgeTopics = [
  { title: "Preliminary vs. detailed estimates", body: "A preliminary estimate guides a decision to proceed. A detailed estimate, built from a measured BOQ, is a commitment. Confusing the two is the most expensive misunderstanding in construction.", href: "/cost-estimation" },
  { title: "Reading a bill of quantities", body: "Every BOQ line should show description, unit, quantity and rate. If you cannot see the rate analysis, you cannot challenge the price.", href: "/boq" },
  { title: "Soil investigation", body: "Bearing capacity determines your foundation type and cost. On a large plot, skipping a soil report is a false economy of a few lakh against a seven-figure risk.", href: "/services/gray-structure" },
  { title: "Covered area explained", body: "Covered area, built-up area, saleable area and carpet area are not the same. Contracts must state which one the rate applies to.", href: "/tools/calculators" },
  { title: "Programme and critical path", body: "A programme is a sequence with dependencies, not a list of dates. Understanding the critical path tells you which delay actually costs you time.", href: "/process" },
  { title: "Defects liability", body: "A stated period after handover during which the contractor rectifies defects at their cost. Get it in writing, with a retention mechanism.", href: "/terms" },
] as const;

/* ---------- Careers, vendors, tenders ---------- */
export const openRoles = [
  { title: "Project Manager", dept: "Delivery", location: "Islamabad", type: "Full-time", exp: "8+ years", remit: "Own delivery of two to three concurrent projects: programme, cost, quality, safety and client reporting." },
  { title: "Site Engineer — Structure", dept: "Delivery", location: "Islamabad / Lahore", type: "Full-time", exp: "4+ years", remit: "Setting-out, reinforcement inspection, pour supervision, level control and daily site records." },
  { title: "Architect", dept: "Design", location: "Islamabad", type: "Full-time", exp: "3+ years", remit: "Concept through construction documentation, 3D visualisation and municipal submission packages." },
  { title: "Structural Engineer", dept: "Engineering", location: "Islamabad", type: "Full-time", exp: "5+ years", remit: "Analysis, design and detailing of RCC and steel structures, with site review and sign-off." },
  { title: "MEP Engineer", dept: "Engineering", location: "Islamabad", type: "Full-time", exp: "5+ years", remit: "Electrical, plumbing and HVAC design, coordination and commissioning." },
  { title: "Quantity Surveyor", dept: "Cost & Contracts", location: "Islamabad", type: "Full-time", exp: "4+ years", remit: "Taking off quantities, rate analysis, valuations, variations and final accounts." },
  { title: "Interior Designer", dept: "Interiors", location: "Islamabad", type: "Full-time", exp: "3+ years", remit: "Space planning, joinery detailing, material specification and FF&E coordination." },
  { title: "Site Supervisor — Finishes", dept: "Delivery", location: "Islamabad", type: "Full-time", exp: "6+ years", remit: "Supervise finishing trades to drawing, control quality at each stage and close snags." },
  { title: "Graduate Engineer Programme", dept: "Delivery", location: "Islamabad", type: "24-month programme", exp: "0 – 2 years", remit: "Rotations across structure, MEP, cost and site delivery with a assigned mentor." },
] as const;

export const vendorCategories = [
  "Cement & Aggregate", "Steel Reinforcement", "Structural Steel Fabrication", "Ready-Mix Concrete",
  "Bricks & Blocks", "Waterproofing Systems", "Stone & Marble", "Tiles & Sanitaryware",
  "Electrical Materials", "HVAC Systems", "Plumbing Materials", "Fire Safety Systems",
  "Joinery & Woodwork", "Glass & Aluminium", "Paints & Finishes", "Landscaping & Nursery",
  "Elevators", "Smart Home & AV", "Scaffolding & Formwork", "Plant & Machinery Hire",
  "Transport & Logistics", "Specialist Subcontractors",
] as const;

export const openTenders = [
  { ref: "CX-ENQ-1042", title: "Supply and installation of elevators — residential project, Islamabad", closes: "Rolling", region: "Islamabad", note: "Prequalification documents required with first submission." },
  { ref: "CX-ENQ-1057", title: "Stone cladding subcontract — commercial facade, Main Boulevard", closes: "Rolling", region: "Islamabad", note: "Mock-up panel required prior to award." },
  { ref: "CX-ENQ-1063", title: "Ready-mix concrete supply — structural works, Lahore", closes: "Rolling", region: "Lahore", note: "Mix designs and test certificates mandatory." },
  { ref: "CX-ENQ-1071", title: "Joinery fabrication — bespoke wardrobes and doors", closes: "Rolling", region: "Islamabad", note: "Workshop visit and sample approval required." },
] as const;

/* ---------- Estimator model ---------- */
export const cityFactors: Record<string, number> = {
  Islamabad: 1.0,
  Rawalpindi: 0.96,
  Lahore: 0.97,
  Karachi: 1.02,
  Faisalabad: 0.92,
  Multan: 0.92,
  Peshawar: 0.94,
  Gujranwala: 0.92,
  Sialkot: 0.92,
  Quetta: 1.04,
};

/** Indicative base rates, PKR per sq ft of covered area, specification band. */
export const specBands = [
  { key: "standard", label: "Standard", rate: 5200, note: "Sound structure, dependable local finishes, essential services." },
  { key: "premium", label: "Premium", rate: 7400, note: "Imported sanitaryware and fittings, stone in principal areas, VRF or quality splits." },
  { key: "luxury", label: "Luxury", rate: 10500, note: "Bespoke joinery throughout, natural stone, designer lighting, full automation provision." },
  { key: "signature", label: "Signature", rate: 14800, note: "Archive-grade specification: book-matched stone, engineered envelope, full smart integration, imported FF&E." },
] as const;

export const scopeMultipliers: Record<string, number> = {
  "Gray structure only": 0.46,
  "Turnkey (design to handover)": 1,
  "Finishes & MEP only": 0.54,
  "Interior fit-out only": 0.38,
  "Renovation & remodelling": 0.68,
};

export const materialRates = {
  brickBats: 1180, // PKR per cft brick ballast
  sand: 1450, // PKR per cft (Ravi/Chenab sand, washed)
  crush: 2100, // PKR per cft (Margalla crush)
  cementBag: 1420, // PKR per 50 kg bag
  steel: 285000, // PKR per tonne (Grade 60)
  bricks: 19, // PKR per brick (A-class)
  labourRatio: 0.34,
} as const;
