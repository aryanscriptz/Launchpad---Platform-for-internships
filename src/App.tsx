import { supabase } from './lib/supabase'

import { FormEvent, useEffect, useRef, useState } from "react";

type Job = {
  id: string;
  title: string;
  company: string;
  description: string;
  location: string;
  type: string;
  eligibility: string;
  tag: string;
  when: string;
  created_at: string;
  deadline: string | null;
  application_url: string | null;
};

type ProfileData = {
  full_name: string | null;
  college: string | null;
  program: string | null;
  study_year: string | null;
};

const paths: Record<string, string> = {
  home: "/",
  opportunities: "/opportunities",
  "how-it-works": "/how-it-works",
  pricing: "/pricing",
  about: "/about",
  contact: "/contact",
  terms: "/terms",
  privacy: "/privacy",
  "sign-in": "/sign-in",
  "get-started": "/get-started",
  profile: "/profile",
};

function getPath() {
  const page = new URLSearchParams(window.location.search).get("page") || "home";
  return paths[page] || "/";
}

function Icon({
  name,
  size = 18,
}: {
  name: "arrow" | "home" | "eye" | "eyeOff" | "menu" | "close" | "check" | "search";
  size?: number;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (name === "arrow")
    return (
      <svg {...common}>
        <path d="M5 19 19 5M9 5h10v10" />
      </svg>
    );
  if (name === "home")
    return (
      <svg {...common}>
        <path d="m3 10 9-7 9 7v10H8v-7h8v7" />
      </svg>
    );
  if (name === "eye")
    return (
      <svg {...common}>
        <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
        <circle cx="12" cy="12" r="2.5" />
      </svg>
    );
  if (name === "eyeOff")
    return (
      <svg {...common}>
        <path d="m3 3 18 18M10.6 6.2A11 11 0 0 1 12 6c6.5 0 10 6 10 6a17 17 0 0 1-2.1 2.8M6.6 6.6C3.6 8.3 2 12 2 12s3.5 6 10 6c1 0 2-.2 2.8-.4" />
        <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
      </svg>
    );
  if (name === "menu")
    return (
      <svg {...common}>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </svg>
    );
  if (name === "close")
    return (
      <svg {...common}>
        <path d="m6 6 12 12M18 6 6 18" />
      </svg>
    );
  if (name === "check")
    return (
      <svg {...common}>
        <path d="m5 12 4 4L19 6" />
      </svg>
    );
  return (
    <svg {...common}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  );
}

function Link({
  to,
  children,
  className = "",
  onClick,
}: {
  to: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const href = to === "/" ? "?page=home" : `?page=${to.slice(1)}`;
  return (
    <a href={href} className={className} onClick={onClick}>
      {children}
    </a>
  );
}

function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Launchpad home">
      <span className="brand-symbol">L</span>
      <span>
        launchpad<span className="accent">.</span>
      </span>
    </Link>
  );
}

function Header({
  path,
  navigate,
  user,
  onLogout,
}: {
  path: string;
  navigate: (path: string) => void;
  user: { email?: string } | null;
  onLogout: () => void;
}) {
  const [open, setOpen] = useState(false);
  const follow = (to: string) => {
    setOpen(false);
    navigate(to);
  };
  return (
    <header className="site-header">
      <Brand />
      <nav className={`nav ${open ? "open" : ""}`} aria-label="Primary navigation">
        <Link to="/" className={path === "/" ? "active" : ""} onClick={() => follow("/")}>
          <Icon name="home" size={14} /> Home
        </Link>
        <Link to="/opportunities" className={path === "/opportunities" ? "active" : ""} onClick={() => follow("/opportunities")}>
          Opportunities
        </Link>
        <Link to="/how-it-works" className={path === "/how-it-works" ? "active" : ""} onClick={() => follow("/how-it-works")}>
          How it works
        </Link>
        <Link to="/pricing" className={path === "/pricing" ? "active" : ""} onClick={() => follow("/pricing")}>
          Plans
        </Link>
        <Link to="/about" className={path === "/about" ? "active" : ""} onClick={() => follow("/about")}>
          About
        </Link>
        <div className="mobile-nav-actions">
          {user ? (
            <>
              <Link to="/profile" onClick={() => follow("/profile")}>My profile</Link>
              <button type="button" className="text-link" onClick={() => { setOpen(false); onLogout(); }}>Log out</button>
            </>
          ) : (
            <>
              <Link to="/sign-in" onClick={() => follow("/sign-in")}>Sign in</Link>
              <Link to="/get-started" className="button primary" onClick={() => follow("/get-started")}>
                Get started <Icon name="arrow" size={14} />
              </Link>
            </>
          )}
        </div>
      </nav>
      <div className="nav-end">
        {user ? (
          <>
            <Link to="/profile" onClick={() => navigate("/profile")}>My profile</Link>
            <button type="button" className="text-link" onClick={onLogout}>Log out</button>
          </>
        ) : (
          <>
            <Link to="/sign-in" onClick={() => navigate("/sign-in")}>Sign in</Link>
            <Link className="button primary compact" to="/get-started" onClick={() => navigate("/get-started")}>
              Get started <Icon name="arrow" size={14} />
            </Link>
          </>
        )}
      </div>
      <button className="menu-button" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close navigation" : "Open navigation"}>
        <Icon name={open ? "close" : "menu"} size={22} />
      </button>
    </header>
  );
}

function Constellation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    let frame = 0;
    let points: { x: number; y: number; z: number; pink: boolean; phase: number; speed: number }[] = [];
    let width = 0;
    let height = 0;
    let pointerX = 0;
    let pointerY = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width;
      height = box.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(62, Math.min(108, Math.round((width * height) / 3900)));
      points = Array.from({ length: count }, (_, index) => ({
        x: width * (0.025 + Math.random() * 0.95),
        y: height * (0.04 + Math.random() * 0.92),
        z: 0.45 + Math.random() * 0.9,
        pink: index % 13 === 0 || index === 4,
        phase: Math.random() * Math.PI * 2,
        speed: 0.55 + Math.random() * 0.9,
      }));
    };
    const onPointer = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointerX = (event.clientX - box.left - box.width / 2) / box.width;
      pointerY = (event.clientY - box.top - box.height / 2) / box.height;
    };
    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      const rendered = points.map((point) => ({
        ...point,
        px: point.x + pointerX * point.z * 18 + (reduced ? 0 : Math.sin(time / 1700 * point.speed + point.phase) * 7),
        py: point.y + pointerY * point.z * 14 + (reduced ? 0 : Math.cos(time / 2100 * point.speed + point.phase) * 6),
      }));
      rendered.forEach((point, index) => {
        rendered.slice(index + 1).forEach((other) => {
          const distance = Math.hypot(point.px - other.px, point.py - other.py);
          const reach = Math.min(190, Math.max(130, width * 0.16));
          if (distance < reach) {
            const strength = 1 - distance / reach;
            context.beginPath();
            context.moveTo(point.px, point.py);
            context.lineTo(other.px, other.py);
            context.strokeStyle = point.pink || other.pink
              ? `rgba(255, 105, 166, ${0.18 + strength * 0.42})`
              : `rgba(105, 190, 255, ${0.16 + strength * 0.42})`;
            context.lineWidth = 0.7 + strength * 0.65;
            context.stroke();
          }
        });
        const pulse = reduced ? 0 : (Math.sin(time / 360 + point.phase) + 1) / 2;
        const radius = (point.pink ? 2.6 : 1.7 + point.z * 0.75) + pulse * (point.pink ? 1.7 : 0.8);
        context.beginPath();
        context.arc(point.px, point.py, radius * (point.pink ? 3.2 : 2.1), 0, Math.PI * 2);
        context.fillStyle = point.pink ? `rgba(255, 93, 160, ${0.08 + pulse * 0.13})` : `rgba(85, 183, 255, ${0.035 + pulse * 0.06})`;
        context.fill();
        context.beginPath();
        context.arc(point.px, point.py, radius, 0, Math.PI * 2);
        context.fillStyle = point.pink ? "#ff75ad" : point.z > 0.85 ? "#8bd5ff" : "#5db5f2";
        context.shadowBlur = point.pink ? 18 : 9;
        context.shadowColor = point.pink ? "#ff4f9a" : "#47aaff";
        context.fill();
        context.shadowBlur = 0;
      });
      if (!reduced) frame = requestAnimationFrame(draw);
    };
    resize();
    frame = requestAnimationFrame(draw);
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener("pointermove", onPointer);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);
  return <canvas ref={canvasRef} id="network" aria-label="Animated glowing network of connected nodes" />;
}

function Home({ navigate }: { navigate: (path: string) => void }) {
  return (
    <div className="page">
      <style>{`
        .hero {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          display: flex;
          align-items: center;
          min-height: clamp(590px, 76vh, 760px);
          padding: clamp(64px, 8vw, 112px) clamp(24px, 7vw, 112px);
          color: #f7faff;
          background:
            radial-gradient(ellipse at 78% 48%, rgba(26, 104, 177, .28), transparent 42%),
            radial-gradient(ellipse at 15% 100%, rgba(194, 54, 117, .16), transparent 42%),
            linear-gradient(116deg, #07152c 0%, #0b1d3a 52%, #101a38 100%);
        }
        .hero .scene {
          position: absolute;
          inset: 0;
          z-index: 0;
          width: 100%;
          height: 100%;
          opacity: 1;
          pointer-events: none;
        }
        .hero #network {
          display: block;
          width: 100%;
          height: 100%;
        }
        .hero::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background:
            linear-gradient(90deg, rgba(7,21,44,.74) 0%, rgba(7,21,44,.48) 37%, rgba(7,21,44,.04) 78%),
            linear-gradient(0deg, rgba(7,21,44,.2), transparent 42%);
        }
        .hero-copy {
          position: relative;
          z-index: 2;
          width: min(100%, 760px);
          animation: heroEnter .8s ease-out both;
        }
        .hero-kicker {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin: 0 0 25px;
          padding: 9px 14px;
          border: 1px solid rgba(139, 213, 255, .28);
          border-radius: 999px;
          background: rgba(77, 154, 216, .12);
          color: #b8e4ff;
          font-size: 11px;
          font-weight: 750;
          letter-spacing: .16em;
          text-transform: uppercase;
          backdrop-filter: blur(12px);
        }
        .hero-kicker span {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #ff75ad;
          box-shadow: 0 0 13px #ff75ad;
        }
        .hero .hero-copy h1 {
          max-width: 760px;
          margin: 0;
          color: #f7faff;
          font-size: clamp(52px, 6.5vw, 94px);
          line-height: .99;
          letter-spacing: -.065em;
          font-weight: 780;
          text-wrap: balance;
        }
        .hero .hero-copy h1 em {
          color: #ff78ad;
          font-style: normal;
          text-shadow: 0 0 35px rgba(255, 93, 160, .18);
        }
        .hero .hero-copy p {
          max-width: 560px;
          margin: 27px 0 0;
          color: #c2d1e4;
          font-size: clamp(17px, 1.45vw, 20px);
          line-height: 1.75;
        }
        .hero .hero-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 14px;
          margin-top: 34px;
        }
        .hero .hero-actions .button.primary {
          min-height: 54px;
          padding: 0 25px;
          border: 1px solid #9edcff;
          border-radius: 7px;
          background: #b8e4ff;
          color: #09203b;
          box-shadow: 0 10px 32px rgba(68, 165, 235, .2);
          font-weight: 750;
          transition: transform .2s ease, box-shadow .2s ease, background .2s ease;
        }
        .hero .hero-actions .button.primary:hover {
          transform: translateY(-3px);
          background: #d5f0ff;
          box-shadow: 0 14px 38px rgba(68, 165, 235, .32);
        }
        .hero-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 52px;
          padding: 0 19px;
          border: 1px solid rgba(204, 225, 246, .3);
          border-radius: 7px;
          color: #e2edf9;
          font-size: 14px;
          font-weight: 650;
          text-decoration: none;
          background: rgba(255,255,255,.045);
          backdrop-filter: blur(10px);
          transition: background .2s ease, border-color .2s ease;
        }
        .hero-secondary:hover {
          background: rgba(255,255,255,.12);
          border-color: rgba(184,228,255,.65);
        }
        .hero-note {
          margin-top: 26px;
          color: #91a8c3;
          font-size: 12px;
          letter-spacing: .025em;
        }
        .hero-note strong {
          color: #dcecff;
          font-weight: 650;
        }
        .metric-strip {
          position: relative;
          z-index: 2;
          background: #fff;
        }
        .section-head h2 {
          letter-spacing: -.045em;
        }
        .panel {
          transition: transform .25s ease, box-shadow .25s ease;
        }
        .panel:hover {
          transform: translateY(-5px);
          box-shadow: 0 18px 42px rgba(17, 39, 68, .1);
        }
        @keyframes heroEnter {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 640px) {
          .hero {
            min-height: 620px;
            padding: 74px 24px;
          }
          .hero .scene { opacity: .78; }
          .hero::before {
            background: linear-gradient(90deg, rgba(7,21,44,.82), rgba(7,21,44,.45));
          }
          .hero .hero-copy h1 {
            font-size: clamp(48px, 12vw, 68px);
          }
          .hero .hero-copy p { font-size: 16px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-copy { animation: none; }
          .hero .scene { opacity: .9; }
          .panel { transition: none; }
        }
      `}</style>
      <section className="hero">
        <div className="hero-copy">
          <div className="hero-kicker"><span /> THE CAREER LAUNCHPAD FOR STUDENTS</div>
          <h1>
  Your next move
  <br />
  has <em style={{ color: "#067d41" }}>momentum.</em>
</h1>
          <p>
            Find internships and early-career roles designed for where you are — and where you want
            to go. Turn what you are learning today into what you can become tomorrow.
          </p>
          <div className="hero-actions">
            <Link
              to="/opportunities"
              className="button primary"
              onClick={() => navigate("/opportunities")}
            >
              Find opportunities <Icon name="arrow" size={15} />
            </Link>
            <Link to="/how-it-works" className="hero-secondary" onClick={() => navigate("/how-it-works")}>
              See how it works
            </Link>
          </div>
          <div className="hero-note">Made for <strong>students</strong> taking their first step into the professional world.</div>
        </div>
        <div className="scene">
          <Constellation />
        </div>
      </section>
      <div className="metric-strip">
        <div className="metric">
          <strong>2,400+</strong>
          <span>early-career opportunities</span>
        </div>
        <div className="metric">
          <strong>860</strong>
          <span>teams open to new talent</span>
        </div>
        <div className="metric">
          <strong>84%</strong>
          <span>roles welcome students</span>
        </div>
      </div>
      <CompanyTicker />
      <section className="section wrap">
        <div className="section-head">
          <div>
            <h2>
              Room to find your <em>fit.</em>
            </h2>
          </div>
        </div>
        <div className="bento">
          <article className="panel tall">
            <div>
              <h3>Experience that moves you forward.</h3>
              <p>
                Explore student-friendly internships and entry-level jobs across design,
                engineering, research, and more.
              </p>
            </div>
          </article>
          <div className="panel-side">
            <article className="panel">
              <div>
                <h3>Your search, your pace.</h3>
                <p>
                  Filter by location, role type, and interests to find work that makes sense for
                  you.
                </p>
              </div>
            </article>
            <article className="panel">
              <div>
                <h3>Build toward what’s next.</h3>
                <p>Keep your shortlist close and make each application count.</p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}


function CompanyTicker() {
  const companies = ["Google", "Microsoft", "Amazon", "Adobe", "Deloitte", "Accenture", "Infosys", "TCS", "IBM"];

  return (
    <section className="company-ticker" aria-label="Companies represented in this Launchpad presentation">
      <style>{`
        .company-ticker {
          overflow: hidden;
          position: relative;
          background: #101b35;
          color: #f4f6fb;
          padding: 22px 0;
          border-top: 1px solid rgba(255,255,255,.08);
          border-bottom: 1px solid rgba(255,255,255,.08);
        }
        .company-ticker-label {
          text-align: center;
          color: #aab6ce;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .2em;
          text-transform: uppercase;
          margin: 0 0 15px;
        }
        .company-ticker-track {
          display: flex;
          width: max-content;
          animation: companyTickerScroll 32s linear infinite;
        }
        .company-ticker:hover .company-ticker-track {
          animation-play-state: paused;
        }
        .company-ticker-group {
          display: flex;
          align-items: center;
          flex-shrink: 0;
          gap: clamp(34px, 6vw, 82px);
          padding: 0 clamp(17px, 3vw, 41px);
        }
        .company-ticker-name {
          color: #f4f6fb;
          font-size: clamp(17px, 2vw, 23px);
          font-weight: 700;
          letter-spacing: -.035em;
          white-space: nowrap;
          opacity: .88;
        }
        @keyframes companyTickerScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .company-ticker-track { animation: none; }
        }
      `}</style>
      <p className="company-ticker-label">Companies shaping the future of work</p>
      <div className="company-ticker-track">
        {[0, 1].map((copy) => (
          <div className="company-ticker-group" key={copy} aria-hidden={copy === 1}>
            {companies.map((company) => (
              <span className="company-ticker-name" key={`${copy}-${company}`}>{company}</span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function Opportunities() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [sort, setSort] = useState("recent");
  const [limit, setLimit] = useState(6);
  const [selected, setSelected] = useState<Job | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const loadJobs = async () => {
      setLoading(true);
      setError("");
      const { data, error } = await supabase
        .from("opportunities")
        .select("id, title, company, description, location, opportunity_type, eligibility, application_url, deadline, created_at")
        .eq("status", "published")
        .order("created_at", { ascending: false });

      if (!active) return;
      if (error) {
        setError(error.message);
        setJobs([]);
      } else {
        const rows = (data || []) as Array<{
          id: string;
          title: string;
          company: string;
          description: string | null;
          location: string | null;
          opportunity_type: string | null;
          eligibility: string | null;
          application_url: string | null;
          deadline: string | null;
          created_at: string;
        }>;
        setJobs(rows.map((item) => ({
          id: item.id,
          title: item.title,
          company: item.company,
          description: item.description || "No description has been added yet.",
          location: item.location || "Location not specified",
          type: item.opportunity_type || "Opportunity",
          eligibility: item.eligibility || "Eligibility not specified",
          tag: item.opportunity_type || "Other",
          when: item.created_at ? new Date(item.created_at).toLocaleDateString() : "Recently added",
          created_at: item.created_at,
          deadline: item.deadline,
          application_url: item.application_url,
        })));
      }
      setLoading(false);
    };
    loadJobs();
    return () => { active = false; };
  }, []);

  const categories: string[] = Array.from(new Set<string>(jobs.map((job) => job.tag)));
  const locations: string[] = Array.from(new Set<string>(jobs.map((job) => job.location)));
  const types: string[] = Array.from(new Set<string>(jobs.map((job) => job.type)));

  const filtered = jobs
    .filter((job) => !query || `${job.title} ${job.company} ${job.tag}`.toLowerCase().includes(query.toLowerCase()))
    .filter((job) => !category || job.tag === category)
    .filter((job) => !location || job.location === location)
    .filter((job) => !type || job.type === type)
    .sort((a, b) => sort === "company"
      ? a.company.localeCompare(b.company)
      : new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  const reset = () => {
    setCategory("");
    setLocation("");
    setType("");
    setQuery("");
  };

  return (
    <section className="page section wrap opportunities-page">
      <div className="op-intro">
        <h1>Find your <em>first.</em></h1>
        <p>Student-friendly roles from teams ready to meet emerging talent.</p>
      </div>
      <div className="op-layout">
        <aside className="filters">
          <div className="filter-heading">
            <h3>Refine results</h3>
            <button onClick={reset}>Reset</button>
          </div>
          <Filter label="Category" value={category} setValue={setCategory} values={categories} />
          <Filter label="Location" value={location} setValue={setLocation} values={locations} />
          <Filter label="Role type" value={type} setValue={setType} values={types} />
          <div className="filter-status"><span className="status-dot" /> Published opportunities only</div>
        </aside>
        <div className="results-column">
          <div className="searchbar">
            <label className="search-field">
              <Icon name="search" size={17} />
              <span className="sr-only">Search opportunities</span>
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search role, company, or skill" />
            </label>
            <label className="sort-field">
              <span>Sort by</span>
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                <option value="recent">Most recent</option>
                <option value="company">Company A–Z</option>
              </select>
            </label>
          </div>
          <div className="results-meta"><strong>{filtered.length} opportunities</strong></div>
          {loading ? (
            <p>Loading opportunities...</p>
          ) : error ? (
            <div className="empty-state"><h3>Couldn't load opportunities</h3><p>{error}</p></div>
          ) : (
            <div className="cards">
              {filtered.slice(0, limit).map((job) => <JobCard key={job.id} job={job} onSelect={() => setSelected(job)} />)}
              {!filtered.length && (
                <div className="empty-state">
                  <h3>No published opportunities yet</h3>
                  <p>Try changing your filters, or check back when new roles are added.</p>
                  <button className="text-link" onClick={reset}>Reset filters</button>
                </div>
              )}
            </div>
          )}
          {!loading && !error && filtered.length > limit && (
            <div className="pagination"><button className="button" onClick={() => setLimit(limit + 3)}>Load more roles</button></div>
          )}
        </div>
      </div>
      {selected && <JobDrawer job={selected} close={() => setSelected(null)} />}
    </section>
  );
}

function Filter({
  label,
  value,
  setValue,
  values,
}: {
  label: string;
  value: string;
  setValue: (value: string) => void;
  values: string[];
}) {
  return (
    <label className="filter-field">
      <span>{label}</span>
      <select value={value} onChange={(event) => setValue(event.target.value)}>
        <option value="">All {label.toLowerCase()}s</option>
        {values.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>
    </label>
  );
}

function JobCard({ job, onSelect }: { job: Job; onSelect: () => void }) {
  return (
    <button className="card" onClick={onSelect}>
      <div className="card-top">
        <span className="company-mark">{job.company.charAt(0)}</span>
        <span>{job.when}</span>
      </div>
      <div className="card-copy">
        <span className="company-name">{job.company}</span>
        <h3>{job.title}</h3>
        <p>
          {job.location} <i /> {job.type}
        </p>
      </div>
      <div className="card-bottom">
        <div className="tags">
          <span>{job.tag}</span>
          <span>{job.eligibility}</span>
        </div>
        <span className="card-arrow">
          <Icon name="arrow" size={15} />
        </span>
      </div>
    </button>
  );
}

function JobDrawer({ job, close }: { job: Job; close: () => void }) {
  return (
    <div
      className="drawer"
      role="dialog"
      aria-modal="true"
      aria-label={`${job.title} details`}
      onMouseDown={(event) => event.target === event.currentTarget && close()}
    >
      <div className="drawer-inner">
        <button className="close" onClick={close} aria-label="Close job details">
          <Icon name="close" size={20} />
        </button>
        <p className="drawer-company">
          {job.company} · {job.when}
        </p>
        <h2>{job.title}</h2>
        <p className="drawer-meta">
          {job.location} · {job.type}
        </p>
        <p>{job.description}</p>
        <p><strong>Eligibility:</strong> {job.eligibility}</p>
        {job.deadline && <p><strong>Application deadline:</strong> {new Date(job.deadline).toLocaleDateString()}</p>}
        {job.application_url ? (
          <a className="button primary" href={job.application_url} target="_blank" rel="noreferrer">
            Continue to application <Icon name="arrow" size={15} />
          </a>
        ) : (
          <p>An application link has not been added for this opportunity yet.</p>
        )}
      </div>
    </div>
  );
}

type FormErrors = Partial<
  Record<
    "name" | "email" | "password" | "confirm" | "college" | "program" | "year" | "terms",
    string
  >
>;

function Signup({ navigate }: { navigate: (path: string) => void }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
const [authError, setAuthError] = useState("");
const [confirmationRequired, setConfirmationRequired] = useState(false);

const submit = async (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();

  const data = new FormData(event.currentTarget);
  const next: FormErrors = {};

  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const password = String(data.get("password") || "");
  const college = String(data.get("college") || "").trim();
  const program = String(data.get("program") || "").trim();
  const year = String(data.get("year") || "");

  if (!name) next.name = "Enter your full name.";
  if (!email) next.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    next.email = "Enter a valid email address.";

  if (!password) next.password = "Create a password.";
  else if (password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password))
    next.password = "Use 8+ characters with a number and uppercase letter.";

  if (!data.get("confirm")) next.confirm = "Confirm your password.";
  else if (data.get("confirm") !== password)
    next.confirm = "Passwords do not match.";

  if (!college) next.college = "Enter your college or university.";
  if (!program) next.program = "Enter your degree or program.";
  if (!year) next.year = "Select your graduation year.";
  if (!data.get("terms")) next.terms = "You must agree before creating an account.";

  setErrors(next);
  setAuthError("");

  if (Object.keys(next).length > 0) return;

  setLoading(true);

  try {
    const { data: authData, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
          college,
          program,
          study_year: year,
        },
      },
    });

    if (error) {
      setAuthError(error.message);
      return;
    }

    setConfirmationRequired(!authData.session);
    setSubmitted(true);
  } catch {
    setAuthError("Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
};
  const inputClass = (key: keyof FormErrors) =>
    errors[key] ? "field-input invalid" : "field-input";
  return (
    <section className="page signup-page">
      <div className="signup-context">
        <Link to="/" className="back-home" onClick={() => navigate("/")}>
          <Icon name="home" size={15} /> Back to home
        </Link>
        <div>
          <h1>
            Begin with a<br />
            <em>clearer view.</em>
          </h1>
          <p>
            Create your student profile to save roles, shape your search, and keep every next step
            in one place.
          </p>
          <ul>
            <li>
              <span>
                <Icon name="check" size={14} />
              </span>
              Save roles and build a focused shortlist
            </li>
            <li>
              <span>
                <Icon name="check" size={14} />
              </span>
              See opportunities matched to your path
            </li>
            <li>
              <span>
                <Icon name="check" size={14} />
              </span>
              Stay organized as applications move forward
            </li>
          </ul>
        </div>
      </div>
      <div className="signup-form-wrap">
        <div className="signup-form-head">
          <h2>Create an account</h2>
          <p>
            Already have an account?{" "}
            <Link to="/sign-in" onClick={() => navigate("/sign-in")}>
              Sign in
            </Link>
          </p>
        </div>
        {submitted ? (
          <div className="success-card" role="status">
            <span>
              <Icon name="check" size={20} />
            </span>
           <h2>
  {confirmationRequired
    ? "Check your inbox."
    : "You’re ready to launch."}
</h2>

<p>
  {confirmationRequired
    ? "Your account has been created. Please check your email and confirm your account before signing in."
    : "Your profile has been created. Start exploring opportunities selected for emerging talent."}
</p>
            <p>
              Your profile has been created. Start exploring opportunities selected for emerging
              talent.
            </p>
            <button className="button primary" onClick={() => navigate("/opportunities")}>
              Explore opportunities <Icon name="arrow" size={15} />
            </button>
          </div>
        ) : (
          <form className="signup-form" onSubmit={submit} noValidate>
            <Field
              label="Full name"
              name="name"
              autoComplete="name"
              placeholder="Your first and last name"
              error={errors.name}
              className={inputClass("name")}
            />
            <Field
              label="Email address"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@university.edu"
              error={errors.email}
              className={inputClass("email")}
            />
            <div className="field-row">
              <PasswordField
                label="Password"
                name="password"
                show={showPassword}
                toggle={() => setShowPassword(!showPassword)}
                error={errors.password}
              />
              <PasswordField
                label="Confirm password"
                name="confirm"
                show={showConfirm}
                toggle={() => setShowConfirm(!showConfirm)}
                error={errors.confirm}
              />
            </div>
            <p className="password-hint">
              Use 8+ characters, including an uppercase letter and a number.
            </p>
            <Field
              label="College or university"
              name="college"
              autoComplete="organization"
              placeholder="Start typing your school"
              error={errors.college}
              className={inputClass("college")}
            />
            <Field
              label="Degree or program"
              name="program"
              placeholder="e.g. B.S. Computer Science"
              error={errors.program}
              className={inputClass("program")}
            />
            <label className="form-field">
              <span>
                Graduation year <b>*</b>
              </span>
              <select name="year" className={inputClass("year")} defaultValue="">
                <option value="" disabled>
                  Select a year
                </option>
                {[2026, 2027, 2028, 2029, 2030, 2031].map((year) => (
                  <option key={year}>{year}</option>
                ))}
              </select>
              {errors.year && <small className="field-error">{errors.year}</small>}
            </label>
            <label className={`consent ${errors.terms ? "invalid" : ""}`}>
              <input name="terms" type="checkbox" />
              <span className="custom-check">
                <Icon name="check" size={12} />
              </span>
              <span>
                I agree to the{" "}
                <Link to="/terms" onClick={() => navigate("/terms")}>
                  Terms of Service
                </Link>{" "}
                and acknowledge the{" "}
                <Link to="/privacy" onClick={() => navigate("/privacy")}>
                  Privacy Policy
                </Link>
                . <b>*</b>
                {errors.terms && <small className="field-error">{errors.terms}</small>}
              </span>
            </label>

            {authError && (
  <p className="field-error" role="alert">
    {authError}
  </p>
)}
           <button
  className="button primary signup-submit"
  type="submit"
  disabled={loading}
>
  {loading ? "Creating account..." : "Create my account"}
  {!loading && <Icon name="arrow" size={16} />}
</button> 
          </form>
        )}
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  error,
  type = "text",
  ...props
}: {
  label: string;
  name: string;
  error?: string;
  type?: string;
  [key: string]: unknown;
}) {
  return (
    <label className="form-field">
      <span>
        {label} <b>*</b>
      </span>
      <input name={name} type={type} {...props} aria-invalid={!!error} />
      {error && <small className="field-error">{error}</small>}
    </label>
  );
}

function PasswordField({
  label,
  name,
  show,
  toggle,
  error,
}: {
  label: string;
  name: string;
  show: boolean;
  toggle: () => void;
  error?: string;
}) {
  return (
    <label className="form-field">
      <span>
        {label} <b>*</b>
      </span>
      <span className={`password-control ${error ? "invalid" : ""}`}>
        <input
          name={name}
          type={show ? "text" : "password"}
          autoComplete={name === "password" ? "new-password" : "new-password"}
          aria-invalid={!!error}
        />
        <button
          type="button"
          onClick={toggle}
          aria-label={show ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
        >
          <Icon name={show ? "eyeOff" : "eye"} size={18} />
        </button>
      </span>
      {error && <small className="field-error">{error}</small>}
    </label>
  );
}


function SignIn({ navigate }: { navigate: (path: string) => void }) {
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") || "").trim();
    const password = String(data.get("password") || "");

    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    navigate("/opportunities");
  };

  return (
    <section className="page section wrap auth-page">
      <h1>
        Welcome <em>back.</em>
      </h1>

      <form className="form-card" onSubmit={handleSubmit}>
        <Field
          label="Email address"
          name="email"
          type="email"
          className="field-input"
          required
        />

        <PasswordField
          label="Password"
          name="password"
          show={show}
          toggle={() => setShow(!show)}
        />

        {error && <p className="field-error">{error}</p>}

        <button className="button primary" type="submit" disabled={loading}>
          {loading ? "Signing in..." : "Sign in"}
          {!loading && <Icon name="arrow" size={15} />}
        </button>

        <p>
          New to Launchpad?{" "}
          <Link
            to="/get-started"
            className="text-link"
            onClick={() => navigate("/get-started")}
          >
            Create an account
          </Link>
        </p>
      </form>
    </section>
  );
}

function Profile({ user }: { user: { id: string; email?: string } }) {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const loadProfile = async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("full_name, college, program, study_year")
        .eq("id", user.id)
        .single();
      if (!active) return;
      if (error) setError(error.message);
      else setProfile(data as ProfileData);
      setLoading(false);
    };
    loadProfile();
    return () => { active = false; };
  }, [user.id]);

  return (
    <section className="page section wrap info-page">
      <h1>Your <em>profile.</em></h1>
      <p>Your Launchpad account details.</p>
      {loading ? <p>Loading your profile...</p> : error ? <p className="field-error">{error}</p> : (
        <div className="form-card">
          <h2>{profile?.full_name || "Name not provided"}</h2>
          <p><strong>Email:</strong> {user.email || "Not available"}</p>
          <p><strong>College:</strong> {profile?.college || "Not provided"}</p>
          <p><strong>Program:</strong> {profile?.program || "Not provided"}</p>
          <p><strong>Graduation year:</strong> {profile?.study_year || "Not provided"}</p>
        </div>
      )}
    </section>
  );
}

function StandardPage({ type, navigate }: { type: string; navigate: (path: string) => void }) {
  if (type === "/how-it-works")
    return (
      <section className="page section wrap">
        <h1>
          Three steps.
          <br />
          <em>Real momentum.</em>
        </h1>
        <div className="timeline">
          {[
            [
              "01",
              "Set your direction",
              "Choose fields, locations, and work styles that fit your goals.",
            ],
            [
              "02",
              "Explore real openings",
              "Use focused filters for roles designed for emerging talent.",
            ],
            ["03", "Make your move", "Save roles, prepare, and take the next step."],
          ].map((item) => (
            <article key={item[0]}>
              <b>{item[0]}</b>
              <h3>{item[1]}</h3>
              <p>{item[2]}</p>
            </article>
          ))}
        </div>
        <h2>
          Questions, <em>answered.</em>
        </h2>
        <div className="faq">
          <details>
            <summary>Who is Launchpad for?</summary>
            <p>College students, recent graduates, and anyone starting an early-career search.</p>
          </details>
          <details>
            <summary>Is it free?</summary>
            <p>Yes. Browsing and saving a starter set of opportunities is free.</p>
          </details>
          <details>
            <summary>How do I apply?</summary>
            <p>Open a listing to review details and continue to the employer application.</p>
          </details>
        </div>
        <Link to="/get-started" className="button primary" onClick={() => navigate("/get-started")}>
          Create your free account <Icon name="arrow" size={15} />
        </Link>
      </section>
    );
  if (type === "/pricing")
    return (
      <section className="page section wrap">
        <h1>
          Start free.
          <br />
          <em>Go further.</em>
        </h1>
        <div className="pricing-grid">
          <article className="price">
            <h3>Starter</h3>
            <h2>$0</h2>
            <p>Browse roles, save 10, and create your profile.</p>
            <Link to="/get-started" className="button" onClick={() => navigate("/get-started")}>
              Get started <Icon name="arrow" size={14} />
            </Link>
          </article>
          <article className="price featured">
            <h3>Plus</h3>
            <h2>
              $6 <small>/ month</small>
            </h2>
            <p>Unlimited saves, application tracker, and profile insights.</p>
            <Link
              to="/get-started"
              className="button primary"
              onClick={() => navigate("/get-started")}
            >
              Start Plus <Icon name="arrow" size={14} />
            </Link>
          </article>
        </div>
      </section>
    );
  const content: Record<string, [string, string, string]> = {
    "/about": [
      "About Launchpad",
      "A considered starting point.",
      "We connect students and recent graduates with internships and early-career opportunities.",
    ],
    "/terms": [
      "Terms",
      "Clear expectations.",
      "Launchpad helps users discover opportunities. Listings may change and employers control their application process.",
    ],
    "/privacy": [
      "Privacy",
      "Your information matters.",
      "We use information you provide to operate your account and personalize opportunity discovery. Saved roles are stored in your browser.",
    ],
  };
  const [eyebrow, title, body] = content[type] || [
    "Page not found",
    "This path is off the map.",
    "Use the navigation to explore Launchpad.",
  ];
  return (
    <section className="page section wrap info-page">
      <h1>{eyebrow}</h1>
      <h2>{title}</h2>
      <p>{body}</p>
      <Link
        to="/opportunities"
        className="button primary"
        onClick={() => navigate("/opportunities")}
      >
        Explore opportunities <Icon name="arrow" size={15} />
      </Link>
    </section>
  );
}

function Footer({ navigate }: { navigate: (path: string) => void }) {
  return (
    <footer className="footer">
      <div className="footer-main">
        <Brand />
        <p>A clearer first step into the world of work.</p>
        <div className="footer-links">
          {[
            ["/opportunities", "Opportunities"],
            ["/how-it-works", "How it works"],
            ["/pricing", "Plans"],
            ["/about", "About"],
            ["/terms", "Terms"],
            ["/privacy", "Privacy"],
          ].map(([to, label]) => (
            <Link key={to} to={to} onClick={() => navigate(to)}>
              {label}
            </Link>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Launchpad</span>
      </div>
    </footer>
  );
}

export default function App() {
  const [path, setPath] = useState(getPath);
  const [user, setUser] = useState<{ id: string; email?: string } | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  const navigate = (next: string) => {
    const page = next === "/" ? "home" : next.slice(1);
    window.history.pushState({}, "", `?page=${page}`);
    setPath(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const pop = () => setPath(getPath());
    window.addEventListener("popstate", pop);
    return () => window.removeEventListener("popstate", pop);
  }, []);

  useEffect(() => {
    document.title = path === "/"
      ? "Launchpad — Find your first"
      : `${path === "/get-started" ? "Create an account" : path.slice(1).replaceAll("-", " ")} — Launchpad`;
  }, [path]);

  useEffect(() => {
    let active = true;
    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) console.error("Supabase session error:", error.message);
      setUser(data.session?.user ? { id: data.session.user.id, email: data.session.user.email } : null);
      setAuthLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ? { id: session.user.id, email: session.user.email } : null);
      setAuthLoading(false);
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!authLoading && (path === "/opportunities" || path === "/profile") && !user) {
      navigate("/sign-in");
    }
  }, [path, user, authLoading]);

  const logout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      window.alert(error.message);
      return;
    }
    navigate("/");
  };

  let page: React.ReactNode;
  if (authLoading && (path === "/opportunities" || path === "/profile")) {
    page = <section className="page section wrap"><p>Checking your session...</p></section>;
  } else if ((path === "/opportunities" || path === "/profile") && !user) {
    page = <section className="page section wrap"><p>Redirecting to sign in...</p></section>;
  } else if (path === "/") page = <Home navigate={navigate} />;
  else if (path === "/opportunities") page = <Opportunities />;
  else if (path === "/profile" && user) page = <Profile user={user} />;
  else if (path === "/get-started") page = <Signup navigate={navigate} />;
  else if (path === "/sign-in") page = <SignIn navigate={navigate} />;
  else page = <StandardPage type={path} navigate={navigate} />;

  return (
    <>
      <Header path={path} navigate={navigate} user={user} onLogout={logout} />
      <main>{page}</main>
      <Footer navigate={navigate} />
    </>
  );
}
