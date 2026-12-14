import { FormEvent, ReactNode, useEffect, useMemo, useState } from "react";

type Item = { title: string; category: string; image: string; desc: string };
type Service = Item & { slug: string; intro: string; capabilities: string[] };

const images = {
  road: "https://images.unsplash.com/photo-1595734939818-f4e0d44957df?auto=format&fit=crop&w=1800&q=85",
  road2:
    "https://images.unsplash.com/photo-1708117242652-25dc76c4b30c?auto=format&fit=crop&w=1400&q=85",
  excavator:
    "https://images.unsplash.com/photo-1503708928676-1cb796a0891e?auto=format&fit=crop&w=1400&q=85",
  bridge:
    "https://images.unsplash.com/photo-1790003457585-8d59bfd82fac?auto=format&fit=crop&w=1800&q=85",
  bridge2:
    "https://images.unsplash.com/photo-1782754690395-81381da15af9?auto=format&fit=crop&w=1400&q=85",
  building:
    "https://images.unsplash.com/photo-1615461476249-718ef8bc369c?auto=format&fit=crop&w=1600&q=85",
  building2:
    "https://images.unsplash.com/photo-1764258777856-723351e71a17?auto=format&fit=crop&w=1400&q=85",
  plant:
    "https://images.unsplash.com/photo-1555763055-bb0503a20e79?auto=format&fit=crop&w=1500&q=85",
  equipment:
    "https://images.unsplash.com/photo-1599119925745-a2d9dca34f75?auto=format&fit=crop&w=1500&q=85",
  water:
    "https://images.unsplash.com/photo-1622505450164-d48d8d3edf55?auto=format&fit=crop&w=1300&q=85",
};

const services: Service[] = [
  {
    slug: "roads-highways",
    title: "Roads & Highways",
    category: "Infrastructure",
    image: images.road,
    desc: "Road formation, paving and associated civil works.",
    intro:
      "Delivering dependable road infrastructure through engineering, construction, and quality-focused project execution.",
    capabilities: [
      "Site survey & setting out",
      "Earthworks & formation",
      "Pavement construction",
      "Asphalt paving",
      "Roadside infrastructure",
      "Quality control",
    ],
  },
  {
    slug: "bridges-drainage",
    title: "Bridges & Drainage",
    category: "Structures",
    image: images.bridge,
    desc: "Structures that improve connectivity and water management.",
    intro:
      "Developing essential infrastructure that improves connectivity, accessibility, and reliable water management.",
    capabilities: [
      "Bridge substructures",
      "Concrete structures",
      "Culverts & channels",
      "Stormwater systems",
      "Slope protection",
      "Construction management",
    ],
  },
  {
    slug: "buildings",
    title: "Buildings",
    category: "Construction",
    image: images.building,
    desc: "Functional, durable structures delivered with coordination.",
    intro:
      "Building functional and durable structures through coordinated construction and engineering expertise.",
    capabilities: [
      "Site preparation",
      "Structural works",
      "Architectural works",
      "Building services",
      "Finishing works",
      "Project coordination",
    ],
  },
  {
    slug: "water-me",
    title: "Water & M&E",
    category: "Engineering",
    image: images.water,
    desc: "Water, mechanical and electrical infrastructure systems.",
    intro:
      "Supporting infrastructure development through water systems and mechanical and electrical engineering solutions.",
    capabilities: [
      "Water supply systems",
      "Piping networks",
      "Mechanical installation",
      "Electrical systems",
      "Testing & commissioning",
      "Technical coordination",
    ],
  },
  {
    slug: "materials-production",
    title: "Materials Production",
    category: "Operations",
    image: images.plant,
    desc: "Coordinated production and project supply capabilities.",
    intro:
      "Supporting construction operations through coordinated materials production and project supply capabilities.",
    capabilities: [
      "Asphalt production",
      "Concrete production",
      "Material testing",
      "Production planning",
      "Site logistics",
      "Quality management",
    ],
  },
];

const projects: Item[] = [
  {
    title: "Regional Road Improvement Works",
    category: "Roads",
    image: images.road,
    desc: "Road formation and paving works supporting dependable regional access.",
  },
  {
    title: "Mountain Route Construction",
    category: "Roads",
    image: images.road2,
    desc: "Coordinated earthworks, drainage and pavement construction.",
  },
  {
    title: "Public Building Development",
    category: "Buildings",
    image: images.building,
    desc: "Integrated structural and architectural construction delivery.",
  },
  {
    title: "Bridge & Approach Works",
    category: "Bridges",
    image: images.bridge,
    desc: "Structural works connecting communities and essential routes.",
  },
  {
    title: "Drainage Infrastructure",
    category: "Bridges",
    image: images.bridge2,
    desc: "Water management structures built for long-term performance.",
  },
  {
    title: "Operations Facility",
    category: "Buildings",
    image: images.building2,
    desc: "A coordinated facility supporting day-to-day operations.",
  },
];

const equipment: Item[] = [
  {
    title: "Earthmoving Equipment",
    category: "Earthworks",
    image: images.excavator,
    desc: "Heavy equipment supporting excavation, grading and formation works.",
  },
  {
    title: "Road Construction Equipment",
    category: "Roadworks",
    image: images.road,
    desc: "Specialised resources supporting controlled pavement delivery.",
  },
  {
    title: "Haulage & Site Logistics",
    category: "Logistics",
    image: images.road2,
    desc: "Transport resources coordinated with site and production teams.",
  },
  {
    title: "Materials Production Plant",
    category: "Production",
    image: images.plant,
    desc: "Production resources supporting consistent project supply.",
  },
];

const articles: Item[] = [
  {
    title: "Progress from active road improvement works",
    category: "Project Updates",
    image: images.road,
    desc: "A field update from coordinated earthworks, drainage and paving activities.",
  },
  {
    title: "Engineering team completes site review",
    category: "Site Visit & Inspections",
    image: images.bridge2,
    desc: "Project teams review progress, quality controls and upcoming activities.",
  },
  {
    title: "Building stronger project connections",
    category: "News & Events",
    image: images.building,
    desc: "An update from the people and partners supporting project delivery.",
  },
  {
    title: "Pavement works move into the next phase",
    category: "Project Updates",
    image: images.road2,
    desc: "Construction activities progress through planned delivery stages.",
  },
  {
    title: "Quality review at production facilities",
    category: "Site Visit & Inspections",
    image: images.plant,
    desc: "A closer look at production coordination and materials management.",
  },
  {
    title: "Team briefing supports safe site delivery",
    category: "News & Events",
    image: images.equipment,
    desc: "Site coordination begins with shared priorities and clear responsibilities.",
  },
];

const nav = [
  ["About", "/about"],
  ["Services", "/services"],
  ["Projects", "/projects"],
  ["Equipment", "/equipment"],
  ["Our Partners", "/partners"],
  ["Media Center", "/media"],
  ["Publications", "/publications"],
  ["Contact", "/contact"],
];

function Icon({ name = "arrow", size = 20 }: { name?: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h13M14 7l5 5-5 5" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </>
    ),
    close: (
      <>
        <path d="m6 6 12 12M18 6 6 18" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m16.5 16.5 4 4" />
      </>
    ),
    plus: (
      <>
        <path d="M12 5v14M5 12h14" />
      </>
    ),
    download: (
      <>
        <path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" />
        <path d="m3 7 9 7 9-7" />
      </>
    ),
    phone: (
      <path d="M6.6 3h3l1.5 5-2 1.7a16 16 0 0 0 5.2 5.2l1.7-2 5 1.5v3c0 2-1.6 3.6-3.6 3.6C9.4 21 3 14.6 3 6.6 3 4.6 4.6 3 6.6 3Z" />
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function go(path: string) {
  window.location.hash = path;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function Link({
  to,
  children,
  className = "",
}: {
  to: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={`#${to}`}
      onClick={(e) => {
        e.preventDefault();
        go(to);
      }}
      className={className}
    >
      {children}
    </a>
  );
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className={`logo ${light ? "light" : ""}`}>
      <span className="logo-mark">
        <i />
        <b>ULL</b>
      </span>
      <span>
        <strong>ULL Construction</strong>
        <small>CO., LTD.</small>
      </span>
    </Link>
  );
}

function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState("");
  useEffect(() => setOpen(false), [path]);
  return (
    <>
      <div className="utility">
        <div className="container">
          <span>Engineering dependable infrastructure</span>
          <span>
            Corporate enquiries <b>→</b>
          </span>
        </div>
      </div>
      <header>
        <div className="container nav-wrap">
          <Logo />
          <nav className={open ? "open" : ""} aria-label="Main navigation">
            <Link to="/" className={path === "/" ? "active" : ""}>
              Home
            </Link>
            {nav.map(([label, href]) => {
              const hasDrop = ["Services", "Projects", "Media Center"].includes(label);
              return (
                <div className="nav-item" key={href}>
                  <Link to={href} className={path.startsWith(href) ? "active" : ""}>
                    {label}
                    {hasDrop && <span className="chev">⌄</span>}
                  </Link>
                  {hasDrop && (
                    <button
                      className="sub-toggle"
                      aria-label={`Toggle ${label} submenu`}
                      onClick={() => setDrop(drop === href ? "" : href)}
                    >
                      <Icon name={drop === href ? "close" : "plus"} size={17} />
                    </button>
                  )}
                  {hasDrop && (
                    <div className={`dropdown ${drop === href ? "show" : ""}`}>
                      {label === "Services" &&
                        services.map((s) => (
                          <Link key={s.slug} to={`/services/${s.slug}`}>
                            {s.title}
                          </Link>
                        ))}
                      {label === "Projects" && (
                        <>
                          <Link to="/projects">All Projects</Link>
                          <Link to="/projects/roads">Road Projects</Link>
                          <Link to="/projects/buildings">Building Projects</Link>
                          <Link to="/projects/bridges">Bridge Projects</Link>
                        </>
                      )}
                      {label === "Media Center" &&
                        ["News & Events", "Project Updates", "Site Visit & Inspections"].map(
                          (x) => (
                            <Link key={x} to={`/media?category=${encodeURIComponent(x)}`}>
                              {x}
                            </Link>
                          ),
                        )}
                    </div>
                  )}
                </div>
              );
            })}
            <Link to="/contact" className="button nav-cta">
              Request a quote <Icon size={16} />
            </Link>
          </nav>
          <button
            className="mobile-toggle"
            aria-label="Toggle navigation"
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} size={25} />
          </button>
        </div>
      </header>
    </>
  );
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <div className={`eyebrow ${light ? "light" : ""}`}>
      <span>⌁</span>
      {children}
    </div>
  );
}

function Hero({
  title,
  intro,
  image,
  parent,
}: {
  title: string;
  intro: string;
  image: string;
  parent?: string;
}) {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `linear-gradient(90deg,rgba(54,9,28,.94) 0%,rgba(54,9,28,.68) 46%,rgba(54,9,28,.12) 100%),url('${image}')`,
      }}
    >
      <div className="container hero-inner">
        <div className="breadcrumbs">
          <Link to="/">HOME</Link>
          <span>/</span>
          {parent && (
            <>
              <span>{parent.toUpperCase()}</span>
              <span>/</span>
            </>
          )}
          <span>{title.toUpperCase()}</span>
        </div>
        <Eyebrow light>{parent || "ULL CONSTRUCTION"}</Eyebrow>
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
    </section>
  );
}

function Button({
  to,
  children,
  outline = false,
  light = false,
}: {
  to: string;
  children: ReactNode;
  outline?: boolean;
  light?: boolean;
}) {
  return (
    <Link to={to} className={`button ${outline ? "outline" : ""} ${light ? "light-btn" : ""}`}>
      {children}
      <Icon size={17} />
    </Link>
  );
}

function SectionHead({
  label,
  title,
  copy,
  center = false,
}: {
  label: string;
  title: string;
  copy?: string;
  center?: boolean;
}) {
  return (
    <div className={`section-head ${center ? "center" : ""}`}>
      <Eyebrow>{label}</Eyebrow>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <article className="service-card">
      <Link to={`/services/${service.slug}`} className="card-image">
        <img src={service.image} alt={`${service.title} construction`} />
      </Link>
      <div className="card-body">
        <span className="number">0{index + 1}</span>
        <p className="meta">{service.category}</p>
        <h3>{service.title}</h3>
        <p>{service.desc}</p>
        <Link to={`/services/${service.slug}`} className="text-link">
          Explore service <Icon size={16} />
        </Link>
      </div>
    </article>
  );
}

function ProjectCard({ project, large = false }: { project: Item; large?: boolean }) {
  return (
    <article className={`project-card ${large ? "large" : ""}`}>
      <img src={project.image} alt={project.title} />
      <div className="project-overlay">
        <span>{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.desc}</p>
        <Link to="/projects/regional-road-improvement">
          View project <Icon size={16} />
        </Link>
      </div>
    </article>
  );
}

function CTA({ title = "Planning your next construction project?" }: { title?: string }) {
  return (
    <section className="cta-wrap">
      <div className="container">
        <div className="cta">
          <div>
            <Eyebrow light>START A CONVERSATION</Eyebrow>
            <h2>{title}</h2>
            <p>
              Let’s work together to develop reliable infrastructure and deliver projects with
              confidence.
            </p>
          </div>
          <div className="button-row">
            <Button to="/contact" light>
              Request a quote
            </Button>
            <Button to="/contact" outline light>
              Contact our team
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <Logo light />
          <p>
            Engineering and construction capability focused on dependable public infrastructure and
            coordinated project delivery.
          </p>
        </div>
        <div>
          <h4>Company</h4>
          <Link to="/about">About ULL</Link>
          <Link to="/equipment">Equipment</Link>
          <Link to="/partners">Our partners</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h4>Services</h4>
          {services.slice(0, 4).map((s) => (
            <Link key={s.slug} to={`/services/${s.slug}`}>
              {s.title}
            </Link>
          ))}
        </div>
        <div>
          <h4>Resources</h4>
          <Link to="/projects">Projects</Link>
          <Link to="/media">Media center</Link>
          <Link to="/publications">Publications</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2025 ULL Construction Co., Ltd.</span>
        <span>Built for dependable infrastructure.</span>
      </div>
    </footer>
  );
}

function Shell({ path, children }: { path: string; children: ReactNode }) {
  return (
    <>
      <Header path={path} />
      <main>{children}</main>
      <CTA />
      <Footer />
    </>
  );
}

function Home({ path }: { path: string }) {
  return (
    <Shell path={path}>
      <section
        className="home-hero"
        style={{
          backgroundImage: `linear-gradient(90deg,rgba(54,9,28,.92),rgba(54,9,28,.18)),url('${images.road}')`,
        }}
      >
        <div className="container">
          <Eyebrow light>ROADS & INFRASTRUCTURE</Eyebrow>
          <h1>Building the routes that move communities forward.</h1>
          <p>
            Coordinated construction expertise across roads, structures, buildings, water systems
            and materials production.
          </p>
          <div className="button-row">
            <Button to="/projects" light>
              View our projects
            </Button>
            <Button to="/services" outline light>
              Explore services
            </Button>
          </div>
        </div>
      </section>
      <section className="section surface">
        <div className="container">
          <SectionHead
            label="WHAT WE BUILD"
            title="Five disciplines, one accountable team."
            copy="From survey and estimate through construction and handover, our teams keep each project connected."
          />
          <div className="service-grid">
            {services.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div>
            <SectionHead label="ABOUT ULL" title="A Loikaw-based builder for public works." />
            <p className="lead">
              ULL Construction brings together engineering discipline, practical site capability and
              coordinated production resources.
            </p>
            <Button to="/about" outline>
              More about the company
            </Button>
          </div>
          <img className="feature-image" src={images.excavator} alt="Construction team at work" />
        </div>
      </section>
    </Shell>
  );
}

function About({ path }: { path: string }) {
  return (
    <Shell path={path}>
      <Hero
        title="About ULL Construction"
        parent="Company"
        image={images.bridge2}
        intro="A construction company bringing engineering focus, practical capability and coordinated delivery to public works."
      />
      <section className="section">
        <div className="container split">
          <div>
            <SectionHead
              label="ABOUT OUR COMPANY"
              title="A Loikaw-based builder for public works."
            />
            <p className="lead">
              ULL Construction is an engineering and construction company focused on infrastructure
              delivery.
            </p>
            <p>
              Our teams coordinate civil works, structures, buildings, water and M&E systems, and
              materials production through a unified project approach.
            </p>
            <p>
              We believe dependable delivery begins with clear planning, disciplined site management
              and consistent quality control.
            </p>
          </div>
          <div className="image-frame">
            <img src={images.road2} alt="Road infrastructure works" />
            <span>ENGINEERING / BUILD / DELIVER</span>
          </div>
        </div>
      </section>
      <section className="section surface">
        <div className="container">
          <SectionHead
            label="COMPANY AT A GLANCE"
            title="Capability you can see on the ground."
            copy="Verified company figures can be added here as approved information becomes available."
          />
          <div className="stat-grid">
            {[
              "Established year",
              "Years of experience",
              "Completed projects",
              "Workforce",
              "Areas of operation",
            ].map((x, i) => (
              <div className="stat" key={x}>
                <span>0{i + 1}</span>
                <strong>
                  Available
                  <br />
                  on request
                </strong>
                <p>{x}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead
            label="OUR CAPABILITIES"
            title="Connected disciplines. Shared responsibility."
          />
          <div className="service-grid">
            {services.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>
      <Process />
      <section className="section surface">
        <div className="container split values">
          <SectionHead
            label="OUR COMMITMENT"
            title="Built around responsible project delivery."
            copy="Clear coordination, practical planning and quality-focused execution shape the way we approach each assignment."
          />
          <div className="value-list">
            {[
              "Engineering discipline",
              "Safety-minded delivery",
              "Quality at every stage",
              "Collaborative working",
            ].map((x, i) => (
              <div key={x}>
                <span>0{i + 1}</span>
                <h3>{x}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}

function Process() {
  const steps = [
    ["Survey", "Understand site conditions and project needs."],
    ["Design & Estimate", "Define scope, quantities and delivery approach."],
    ["Build", "Coordinate people, plant and materials on site."],
    ["Quality Control", "Inspect work and manage quality requirements."],
    ["Handover", "Complete, document and close out responsibly."],
  ];
  return (
    <section className="section process">
      <div className="container">
        <SectionHead label="HOW WE DELIVER" title="From survey to handover." />
        <div className="process-row">
          {steps.map((s, i) => (
            <div key={s[0]}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <h3>{s[0]}</h3>
              <p>{s[1]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services({ path }: { path: string }) {
  return (
    <Shell path={path}>
      <Hero
        title="Five Disciplines. One Accountable Team."
        parent="Services"
        image={images.equipment}
        intro="Integrated construction capability designed to keep planning, production and site delivery connected."
      />
      <section className="section">
        <div className="container split">
          <SectionHead
            label="OUR SERVICES"
            title="Built to solve the full project challenge."
            copy="Each discipline has a clear role. Together, they create a more coordinated path from early site planning to completed infrastructure."
          />
          <img className="feature-image" src={images.bridge} alt="Bridge engineering works" />
        </div>
      </section>
      <section className="section surface">
        <div className="container">
          <div className="service-grid">
            {services.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>
      <section className="section brand-section">
        <div className="container split">
          <img className="feature-image" src={images.plant} alt="Materials production facility" />
          <div>
            <Eyebrow light>INTEGRATED CAPABILITY</Eyebrow>
            <h2>One delivery system, from production to the project site.</h2>
            <p>
              Our disciplines are structured to work together, helping teams coordinate materials,
              equipment, technical decisions and construction sequencing.
            </p>
            <Button to="/contact" outline light>
              Discuss your project
            </Button>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead label="SELECTED PROJECTS" title="Capability proven through delivery." />
          <div className="project-grid">
            {projects.slice(0, 3).map((p, i) => (
              <ProjectCard key={p.title} project={p} large={i === 0} />
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}

function ServiceDetail({ path, service }: { path: string; service: Service }) {
  const gallery = [
    service.image,
    service.slug.includes("bridge") ? images.bridge2 : images.excavator,
    service.slug.includes("building") ? images.building2 : images.road2,
  ];
  return (
    <Shell path={path}>
      <Hero title={service.title} parent="Services" image={service.image} intro={service.intro} />
      <section className="section">
        <div className="container split">
          <div>
            <SectionHead
              label="SERVICE INTRODUCTION"
              title={`Practical expertise for ${service.title.toLowerCase()}.`}
            />
            <p className="lead">{service.intro}</p>
            <p>
              Our project teams connect technical planning, site operations and quality controls to
              create a clear, accountable delivery process.
            </p>
          </div>
          <img className="feature-image" src={gallery[1]} alt={`${service.title} site activity`} />
        </div>
      </section>
      <section className="section surface">
        <div className="container">
          <SectionHead label="KEY CAPABILITIES" title="What we bring to the project." />
          <div className="cap-grid">
            {service.capabilities.map((c, i) => (
              <div key={c}>
                <span>0{i + 1}</span>
                <h3>{c}</h3>
                <p>Planned and coordinated by experienced project teams.</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split reverse-mobile">
          <img
            className="feature-image tall"
            src={gallery[2]}
            alt={`${service.title} construction detail`}
          />
          <div>
            <SectionHead label="OUR APPROACH" title="Controlled delivery at every stage." />
            <p className="lead">
              Good infrastructure depends on decisions made well before construction begins.
            </p>
            <p>
              We align site information, resources, sequencing and inspection points into a
              practical delivery plan. This helps each team understand the work ahead and how
              quality will be maintained.
            </p>
            <ul className="check-list">
              <li>Clear scope and responsibilities</li>
              <li>Coordinated equipment and materials</li>
              <li>Stage-based quality review</li>
              <li>Documented completion and handover</li>
            </ul>
          </div>
        </div>
      </section>
      <Process />
      <Gallery images={gallery} />
      <section className="section surface">
        <div className="container">
          <SectionHead
            label="RELATED PROJECTS"
            title={`Explore ${service.title.toLowerCase()} work.`}
          />
          <div className="project-grid">
            {projects
              .filter((p) =>
                service.title.includes("Road")
                  ? p.category === "Roads"
                  : service.title.includes("Bridge")
                    ? p.category === "Bridges"
                    : true,
              )
              .slice(0, 3)
              .map((p) => (
                <ProjectCard key={p.title} project={p} />
              ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}

function Gallery({ images: gallery }: { images: string[] }) {
  const [lightbox, setLightbox] = useState("");
  return (
    <section className="section gallery-section">
      <div className="container">
        <SectionHead label="PROJECT GALLERY" title="A closer look at the work." />
        <div className="gallery">
          {gallery.map((img, i) => (
            <button
              key={img}
              onClick={() => setLightbox(img)}
              aria-label={`Open gallery image ${i + 1}`}
            >
              <img src={img} alt={`Construction gallery view ${i + 1}`} />
              <span>
                <Icon name="plus" />
              </span>
            </button>
          ))}
        </div>
      </div>
      {lightbox && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setLightbox("")}>
          <button aria-label="Close lightbox">
            <Icon name="close" />
          </button>
          <img src={lightbox} alt="Expanded construction view" />
        </div>
      )}
    </section>
  );
}

function Projects({ path, preset = "All Projects" }: { path: string; preset?: string }) {
  const [filter, setFilter] = useState(preset);
  const [count, setCount] = useState(4);
  const shown = projects
    .filter((p) => filter === "All Projects" || p.category === filter)
    .slice(0, count);
  return (
    <Shell path={path}>
      <Hero
        title="Proven on the Ground. Built for the Future."
        parent="Projects"
        image={images.road2}
        intro="Explore infrastructure work shaped by clear planning, practical construction capability and accountable delivery."
      />
      <section className="section">
        <div className="container split">
          <SectionHead
            label="OUR PROJECTS"
            title="Project experience that speaks through the work."
            copy="Our portfolio spans the core disciplines required to build and improve essential public infrastructure."
          />
          <img className="feature-image" src={images.bridge2} alt="Infrastructure project" />
        </div>
      </section>
      <section className="section surface">
        <div className="container">
          <div className="filter-row" role="tablist">
            {["All Projects", "Roads", "Buildings", "Bridges"].map((x) => (
              <button
                role="tab"
                aria-selected={filter === x}
                className={filter === x ? "active" : ""}
                onClick={() => {
                  setFilter(x);
                  setCount(4);
                }}
                key={x}
              >
                {x}
              </button>
            ))}
          </div>
          <div className="portfolio-grid">
            {shown.map((p, i) => (
              <ProjectCard key={p.title} project={p} large={i === 0} />
            ))}
          </div>
          {count <
            projects.filter((p) => filter === "All Projects" || p.category === filter).length && (
            <button className="load-more" onClick={() => setCount(count + 3)}>
              Load more projects <Icon name="plus" size={17} />
            </button>
          )}
        </div>
      </section>
    </Shell>
  );
}

function ProjectDetail({ path }: { path: string }) {
  return (
    <Shell path={path}>
      <div className="project-detail-page">
        <section className="project-dossier">
          <div className="container">
            <div className="breadcrumbs">
              <Link to="/">HOME</Link>
              <span>/</span>
              <Link to="/projects">PROJECTS</Link>
              <span>/</span>
              <span>REGIONAL ROAD IMPROVEMENT WORKS</span>
            </div>
            <div className="project-dossier-header">
              <div className="project-dossier-copy">
                <Eyebrow>PROJECT CASE STUDY</Eyebrow>
                <h1>Regional Road Improvement Works</h1>
                <p>
                  A coordinated road infrastructure project bringing together earthworks, drainage,
                  pavement and quality control.
                </p>
                <Link to="/projects" className="project-back-link">
                  Explore all projects <Icon size={16} />
                </Link>
              </div>
              <figure className="project-cover">
                <img src={images.road} alt="Road improvement works in progress" />
                <figcaption>
                  <span>01</span>
                  <span>Roads &amp; Highways</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
        <section className="project-facts project-facts-dark" aria-label="Project information">
          <div className="container project-facts-grid">
            {[
              ["Category", "Roads & Highways"],
              ["Location", "Available on request"],
              ["Client", "Available on request"],
              ["Status", "Available on request"],
              ["Duration", "Available on request"],
            ].map(([label, value]) => (
              <div className="project-fact" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </section>
        <section className="section project-overview">
          <div className="container detail-grid">
            <div className="project-story">
              <Eyebrow>PROJECT OVERVIEW</Eyebrow>
              <h2>Building a more dependable route.</h2>
              <p className="lead">
                This reusable project profile is ready for approved project narrative, objectives
                and scope information.
              </p>
              <p>
                The layout prioritises project storytelling without presenting unverified figures
                or client claims. Once supplied, confirmed details can be added to the structured
                information panel.
              </p>
            </div>
            <aside className="project-scope-card">
              <div className="project-scope-heading">
                <Eyebrow>DELIVERY SCOPE</Eyebrow>
                <h3>Work across the route.</h3>
              </div>
              <ul className="project-scope-list">
                <li>Survey and site preparation</li>
                <li>Earthworks and road formation</li>
                <li>Drainage and associated structures</li>
                <li>Pavement and finishing works</li>
              </ul>
            </aside>
          </div>
        </section>
        <Gallery images={[images.road, images.road2, images.excavator]} />
        <section className="section surface">
          <div className="container">
            <SectionHead label="RELATED PROJECTS" title="More work from this discipline." />
            <div className="project-grid">
              {projects.slice(1, 4).map((p) => (
                <ProjectCard key={p.title} project={p} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </Shell>
  );
}

function Equipment({ path }: { path: string }) {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const [selected, setSelected] = useState<Item | null>(null);
  const shown = equipment.filter(
    (x) =>
      (cat === "All" || x.category === cat) && x.title.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <Shell path={path}>
      <Hero
        title="Our Equipment & Operational Resources"
        parent="Equipment"
        image={images.equipment}
        intro="Resources coordinated to support efficient construction, materials movement and dependable project delivery."
      />
      <section className="section">
        <div className="container split">
          <SectionHead
            label="OPERATIONAL CAPABILITY"
            title="The right resources, connected to the work."
            copy="Equipment is most effective when it is planned around the project. Our approach connects operational resources with construction sequencing and site needs."
          />
          <img
            className="feature-image"
            src={images.excavator}
            alt="Heavy construction equipment"
          />
        </div>
      </section>
      <section className="section surface">
        <div className="container">
          <SectionHead label="EQUIPMENT CATALOGUE" title="Explore operational resources." />
          <div className="catalog-tools">
            <label className="search">
              <Icon name="search" />
              <input
                aria-label="Search equipment"
                placeholder="Search equipment"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>
            <div className="filter-row">
              {["All", ...new Set(equipment.map((x) => x.category))].map((x) => (
                <button className={cat === x ? "active" : ""} key={x} onClick={() => setCat(x)}>
                  {x}
                </button>
              ))}
            </div>
          </div>
          <div className="equipment-grid">
            {shown.map((x) => (
              <article key={x.title}>
                <img src={x.image} alt={x.title} />
                <div>
                  <span>{x.category}</span>
                  <h3>{x.title}</h3>
                  <p>{x.desc}</p>
                  <button className="text-link" onClick={() => setSelected(x)}>
                    View details <Icon size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
          {shown.length === 0 && (
            <p className="empty">No equipment categories match your search.</p>
          )}
        </div>
      </section>
      <section className="section brand-section">
        <div className="container split">
          <div>
            <Eyebrow light>OPERATIONAL STRENGTH</Eyebrow>
            <h2>Resources aligned with project priorities.</h2>
            <p>
              Verified fleet quantities, models and operational statistics can be added when
              approved inventory information is supplied.
            </p>
          </div>
          <img className="feature-image" src={images.road2} alt="Site logistics operations" />
        </div>
      </section>
      {selected && (
        <div className="drawer-backdrop" onClick={() => setSelected(null)}>
          <aside className="drawer" onClick={(e) => e.stopPropagation()}>
            <button className="drawer-close" onClick={() => setSelected(null)}>
              <Icon name="close" />
            </button>
            <img src={selected.image} alt={selected.title} />
            <span>{selected.category}</span>
            <h2>{selected.title}</h2>
            <p>{selected.desc}</p>
            <h3>Technical information</h3>
            <p>
              Specifications, model details and quantities will be displayed when verified inventory
              data is available.
            </p>
          </aside>
        </div>
      )}
    </Shell>
  );
}

function Partners({ path }: { path: string }) {
  return (
    <Shell path={path}>
      <Hero
        title="Building Strong Partnerships"
        parent="Our Partners"
        image={images.bridge}
        intro="Working collaboratively toward shared project outcomes, clear responsibilities and dependable delivery."
      />
      <section className="section">
        <div className="container split">
          <div>
            <SectionHead label="WORKING TOGETHER" title="Partnerships built around the project." />
            <p className="lead">
              Complex infrastructure depends on many people working toward the same objective.
            </p>
            <p>
              Our partnership approach values clarity, coordination and practical problem-solving
              across project teams and stakeholders.
            </p>
          </div>
          <img
            className="feature-image"
            src={images.building2}
            alt="Construction project collaboration"
          />
        </div>
      </section>
      <section className="section surface">
        <div className="container">
          <SectionHead
            label="OUR PARTNERS"
            title="Approved partner directory."
            copy="Authentic partner logos and company names will appear here once supplied and approved."
          />
          <div className="partner-grid">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i}>
                <span>PARTNER LOGO</span>
                <small>Approved partner {String(i + 1).padStart(2, "0")}</small>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <SectionHead
            label="PARTNERSHIP APPROACH"
            title="Clear communication. Shared standards. Better outcomes."
          />
          <div className="value-list">
            {[
              "Align objectives",
              "Define responsibilities",
              "Coordinate delivery",
              "Review outcomes",
            ].map((x, i) => (
              <div key={x}>
                <span>0{i + 1}</span>
                <h3>{x}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}

function Media({ path, initial = "" }: { path: string; initial?: string }) {
  const params = new URLSearchParams(path.split("?")[1]);
  const start = params.get("category") || initial || "News & Events";
  const [tab, setTab] = useState(start);
  const [count, setCount] = useState(3);
  const filtered = articles.filter((x) => x.category === tab);
  return (
    <Shell path="/media">
      <Hero
        title="Latest News & Project Updates"
        parent="Media Center"
        image={images.building2}
        intro="Follow company news, construction progress and field activity from across ULL Construction."
      />
      <section className="section">
        <div className="container">
          <div className="filter-row media-tabs">
            {["News & Events", "Project Updates", "Site Visit & Inspections"].map((x) => (
              <button
                className={tab === x ? "active" : ""}
                onClick={() => {
                  setTab(x);
                  setCount(3);
                }}
                key={x}
              >
                {x}
              </button>
            ))}
          </div>
          {filtered[0] && (
            <article className="featured-story">
              <img src={filtered[0].image} alt={filtered[0].title} />
              <div>
                <p className="meta">{filtered[0].category} · 14 MAY 2025</p>
                <h2>{filtered[0].title}</h2>
                <p>{filtered[0].desc}</p>
                <Button to="/media/article">Read the story</Button>
              </div>
            </article>
          )}
        </div>
      </section>
      <section className="section surface">
        <div className="container">
          <SectionHead label="LATEST UPDATES" title={`From ${tab.toLowerCase()}.`} />
          <div className="article-grid">
            {filtered.slice(0, count).map((x) => (
              <article key={x.title}>
                <img src={x.image} alt={x.title} />
                <div>
                  <span>{x.category}</span>
                  <small>14 MAY 2025</small>
                  <h3>{x.title}</h3>
                  <p>{x.desc}</p>
                  <Link to="/media/article" className="text-link">
                    Read more <Icon size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="pagination">
            <button className="active">1</button>
            <button>2</button>
            <button aria-label="Next page">
              <Icon size={16} />
            </button>
          </div>
        </div>
      </section>
    </Shell>
  );
}

function Article({ path }: { path: string }) {
  return (
    <Shell path={path}>
      <section className="article-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">HOME</Link>
            <span>/</span>
            <Link to="/media">MEDIA CENTER</Link>
            <span>/</span>
            <span>ARTICLE</span>
          </div>
          <p className="meta">PROJECT UPDATES · 14 MAY 2025</p>
          <h1>Progress from active road improvement works</h1>
          <p>
            Construction activities continue through planned stages with site, production and
            quality teams working in coordination.
          </p>
        </div>
      </section>
      <article className="article-content">
        <img className="article-cover" src={images.road} alt="Road improvement works" />
        <div className="article-copy">
          <p className="lead">
            This editorial template provides a clear, readable home for approved project updates,
            news and inspection stories.
          </p>
          <p>
            Project communication should help readers understand what is happening on the ground and
            why it matters. The layout combines generous spacing with strong image placement and
            practical navigation.
          </p>
          <h2>Coordinated activity on site</h2>
          <p>
            Site teams work through planned stages, aligning equipment, material availability and
            inspection points. Confirmed project details, quotations and milestones can be added
            when approved for publication.
          </p>
          <blockquote>
            Good project communication is clear, factual and connected to the work.
          </blockquote>
          <p>
            The same template supports News & Events, Project Updates and Site Visit & Inspections
            without losing the individual context of each story.
          </p>
        </div>
      </article>
      <Gallery images={[images.road2, images.excavator, images.plant]} />
      <section className="section surface">
        <div className="container article-nav">
          <Button to="/media" outline>
            Return to media center
          </Button>
          <Button to="/media/article">Next article</Button>
        </div>
      </section>
    </Shell>
  );
}

const docs = [
  {
    title: "ULL Construction Company Profile",
    cat: "Company Profile",
    year: "Available when supplied",
    type: "PDF",
  },
  {
    title: "Corporate Capability Statement",
    cat: "Corporate Publications",
    year: "Available when supplied",
    type: "PDF",
  },
  {
    title: "Project Information Document",
    cat: "Project Documents",
    year: "Available when supplied",
    type: "PDF",
  },
  { title: "Company Report", cat: "Reports", year: "Available when supplied", type: "PDF" },
];

function Publications({ path }: { path: string }) {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All resources");
  const shown = docs.filter(
    (x) =>
      (cat === "All resources" || x.cat === cat) &&
      x.title.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <Shell path={path}>
      <Hero
        title="Publications & Downloads"
        parent="Resources"
        image={images.plant}
        intro="A structured resource centre for approved company publications, profiles, project documents and reports."
      />
      <section className="section">
        <div className="container split">
          <SectionHead
            label="DOCUMENT LIBRARY"
            title="Company information, organised for easy access."
            copy="Search available publications or browse by document category. Download controls activate when approved files are supplied."
          />
          <img
            className="feature-image"
            src={images.building}
            alt="Corporate construction documentation"
          />
        </div>
      </section>
      <section className="section surface">
        <div className="container">
          <div className="catalog-tools">
            <label className="search">
              <Icon name="search" />
              <input
                aria-label="Search publications"
                placeholder="Search documents"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>
            <div className="filter-row">
              {["All resources", ...new Set(docs.map((x) => x.cat))].map((x) => (
                <button className={cat === x ? "active" : ""} key={x} onClick={() => setCat(x)}>
                  {x}
                </button>
              ))}
            </div>
          </div>
          <div className="doc-list">
            {shown.map((x, i) => (
              <article key={x.title}>
                <div className="doc-icon">PDF</div>
                <div>
                  <span>{x.cat}</span>
                  <h3>{x.title}</h3>
                  <p>
                    {x.year} · {x.type}
                  </p>
                </div>
                <button disabled title="File not yet supplied">
                  File pending <Icon name="download" size={17} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}

function Contact({ path }: { path: string }) {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const missing = ["name", "email", "subject", "message"].filter(
      (x) => !String(data.get(x) || "").trim(),
    );
    const email = String(data.get("email") || "");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) missing.push("email-format");
    setErrors(missing);
    if (!missing.length) {
      setSent(true);
      e.currentTarget.reset();
    }
  }
  return (
    <Shell path={path}>
      <Hero
        title="Let’s Build Something Together"
        parent="Contact"
        image={images.road2}
        intro="Connect with our team about business enquiries, project discussions and general company information."
      />
      <section className="section">
        <div className="container">
          <SectionHead
            label="GET IN TOUCH"
            title="Start a conversation with our team."
            copy="Use the enquiry form for project discussions, partnership opportunities and general questions."
          />
          <div className="contact-grid">
            <div className="contact-cards">
              <div>
                <Icon name="pin" />
                <span>Head office</span>
                <strong>Address available on request</strong>
              </div>
              <div>
                <Icon name="phone" />
                <span>Telephone</span>
                <strong>Contact number to be supplied</strong>
              </div>
              <div>
                <Icon name="mail" />
                <span>Email</span>
                <strong>Email address to be supplied</strong>
              </div>
              <div>
                <Icon name="pin" />
                <span>Business hours</span>
                <strong>Hours to be confirmed</strong>
              </div>
            </div>
            <form className="contact-form" onSubmit={submit} noValidate>
              <div className="field-row">
                <Field name="name" label="Full name" required error={errors.includes("name")} />
                <Field
                  name="email"
                  label="Email address"
                  type="email"
                  required
                  error={errors.includes("email") || errors.includes("email-format")}
                />
              </div>
              <div className="field-row">
                <Field name="phone" label="Phone number" />
                <Field name="company" label="Company name" />
              </div>
              <label>
                Subject / Enquiry type <b>*</b>
                <select
                  name="subject"
                  className={errors.includes("subject") ? "invalid" : ""}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select an enquiry type
                  </option>
                  <option>Project enquiry</option>
                  <option>Partnership</option>
                  <option>General information</option>
                </select>
                {errors.includes("subject") && <small>Please choose an enquiry type.</small>}
              </label>
              <label>
                Message <b>*</b>
                <textarea
                  name="message"
                  rows={6}
                  className={errors.includes("message") ? "invalid" : ""}
                  placeholder="Tell us about your enquiry"
                />
                {errors.includes("message") && <small>Please enter a message.</small>}
              </label>
              <button className="button" type="submit">
                Send your enquiry <Icon size={17} />
              </button>
              {sent && (
                <div className="success" role="status">
                  <strong>Thank you for your enquiry.</strong>
                  <span>
                    This prototype has validated your message successfully. Live delivery can be
                    connected when contact details are supplied.
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
      <section className="map-section">
        <div className="container">
          <div>
            <Eyebrow>OFFICE LOCATION</Eyebrow>
            <h2>Visit ULL Construction.</h2>
            <p>Verified address and map coordinates will be added when supplied.</p>
          </div>
          <div className="map-placeholder">
            <Icon name="pin" size={40} />
            <span>MAP LOCATION PENDING</span>
          </div>
        </div>
      </section>
    </Shell>
  );
}

function Field({
  name,
  label,
  type = "text",
  required = false,
  error = false,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  error?: boolean;
}) {
  return (
    <label>
      {label} {required && <b>*</b>}
      <input name={name} type={type} className={error ? "invalid" : ""} placeholder={label} />
      {error && (
        <small>
          {name === "email"
            ? "Enter a valid email address."
            : `Please enter your ${label.toLowerCase()}.`}
        </small>
      )}
    </label>
  );
}

function NotFound({ path }: { path: string }) {
  return (
    <Shell path={path}>
      <section className="not-found">
        <span>404</span>
        <h1>Page not found</h1>
        <p>The page you requested could not be found.</p>
        <Button to="/">Return home</Button>
      </section>
    </Shell>
  );
}

export default function App() {
  const [path, setPath] = useState(() => window.location.hash.slice(1) || "/");
  useEffect(() => {
    const handler = () => setPath(window.location.hash.slice(1) || "/");
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);
  const clean = path.split("?")[0];
  const content = useMemo(() => {
    if (clean === "/") return <Home path={clean} />;
    if (clean === "/about") return <About path={clean} />;
    if (clean === "/services") return <Services path={clean} />;
    if (clean.startsWith("/services/")) {
      const s = services.find((x) => `/services/${x.slug}` === clean);
      return s ? <ServiceDetail path={clean} service={s} /> : <NotFound path={clean} />;
    }
    if (clean === "/projects") return <Projects path={clean} />;
    if (clean === "/projects/roads") return <Projects path={clean} preset="Roads" />;
    if (clean === "/projects/buildings") return <Projects path={clean} preset="Buildings" />;
    if (clean === "/projects/bridges") return <Projects path={clean} preset="Bridges" />;
    if (clean.startsWith("/projects/")) return <ProjectDetail path={clean} />;
    if (clean === "/equipment") return <Equipment path={clean} />;
    if (clean === "/partners") return <Partners path={clean} />;
    if (clean === "/media") return <Media path={path} />;
    if (clean.startsWith("/media/")) return <Article path={clean} />;
    if (clean === "/publications") return <Publications path={clean} />;
    if (clean === "/contact") return <Contact path={clean} />;
    return <NotFound path={clean} />;
  }, [path, clean]);
  return content;
}
