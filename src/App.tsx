import {
  Activity,
  ArrowUpRight,
  Award,
  BarChart3,
  Bot,
  Boxes,
  BriefcaseBusiness,
  ChevronRight,
  CloudCog,
  Code2,
  Database,
  Download,
  ExternalLink,
  Github,
  GitPullRequest,
  GraduationCap,
  Infinity as InfinityIcon,
  Linkedin,
  Layers3,
  Mail,
  Menu,
  Orbit,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  TestTube2,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import {
  achievements,
  education,
  experience,
  heroStats,
  openSource,
  profile,
  projects,
  skillGroups,
  socialLinks,
  type Project,
  type ProjectCategory,
  type SkillGroup,
} from './content/portfolio';

const navItems = [
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#opensource', label: 'Open source' },
  { href: '#contact', label: 'Contact' },
];

const projectIcons: Record<Project['icon'], LucideIcon> = {
  monitor: Activity,
  ledger: ShieldCheck,
  deploy: Rocket,
  copilot: Sparkles,
  review: Bot,
  commerce: ShoppingBag,
  dashboard: BarChart3,
};

const skillIcons: Record<SkillGroup['icon'], LucideIcon> = {
  fullstack: Layers3,
  java: Code2,
  enterprise: Boxes,
  data: Database,
  devops: CloudCog,
  testing: TestTube2,
};

const projectFilters: Array<'All' | ProjectCategory> = ['All', 'Full Stack', 'Java', 'Enterprise', 'AI'];
type ProjectFilter = 'All' | ProjectCategory;

function App() {
  const [activeSection, setActiveSection] = useState('top');
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('All');

  useEffect(() => {
    const handlePointerMove = (event: globalThis.PointerEvent) => {
      document.documentElement.style.setProperty('--cursor-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${event.clientY}px`);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  useEffect(() => {
    const sectionIds = ['top', ...navItems.map((item) => item.href.slice(1))];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-24% 0px -62%', threshold: [0, 0.15, 0.4] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const filteredProjects = useMemo(
    () =>
      projectFilter === 'All'
        ? projects
        : projects.filter((project) => project.categories.includes(projectFilter)),
    [projectFilter],
  );

  return (
    <div className="anime-app">
      <div className="ambient-grid" aria-hidden="true" />
      <div className="cursor-aura" aria-hidden="true" />
      <Header
        activeSection={activeSection}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <main>
        <Hero />

        <section id="projects" className="page-section project-section">
          <div className="section-inner">
            <SectionHeading
              number="01"
              eyebrow="Selected systems"
              title="Engineering with measurable impact."
              copy="Production-minded products across MERN, Java, enterprise automation, and applied AI. Choose a domain to isolate the signal."
            />

            <div className="project-toolbar" aria-label="Filter projects">
              {projectFilters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className={projectFilter === filter ? 'is-active' : ''}
                  aria-pressed={projectFilter === filter}
                  onClick={() => setProjectFilter(filter)}
                >
                  <span>{filter}</span>
                  <small>
                    {filter === 'All'
                      ? projects.length
                      : projects.filter((project) => project.categories.includes(filter)).length}
                  </small>
                </button>
              ))}
            </div>

            <div className="project-grid">
              {filteredProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} featured={projectFilter === 'All' && index < 2} />
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="page-section skill-section">
          <div className="section-inner">
            <SectionHeading
              number="02"
              eyebrow="Technical arsenal"
              title="Six layers. One reliable system."
              copy="The stack spans full-stack product delivery, Java services, Business Central workflows, data infrastructure, DevOps, and engineering quality."
            />
            <div className="skill-grid">
              {skillGroups.map((group, index) => {
                const Icon = skillIcons[group.icon];
                return (
                  <article key={group.title} className="skill-card" style={{ '--skill-index': index } as CSSProperties}>
                    <div className="skill-number">0{index + 1}</div>
                    <div className="skill-icon"><Icon aria-hidden="true" /></div>
                    <p>{group.kicker}</p>
                    <h3>{group.title}</h3>
                    <div className="skill-list">
                      {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="experience" className="page-section experience-section">
          <div className="section-inner">
            <SectionHeading
              number="03"
              eyebrow="Professional timeline"
              title="Enterprise delivery under real constraints."
              copy="Automation, integration, testing, and release engineering for systems used across UK client operations."
            />

            {experience.map((item) => (
              <article key={`${item.company}-${item.role}`} className="experience-card">
                <div className="experience-rail" aria-hidden="true">
                  <span />
                  <i />
                </div>
                <div className="experience-meta">
                  <p>{item.period}</p>
                  <span>{item.location}</span>
                </div>
                <div className="experience-content">
                  <div className="experience-title">
                    <div>
                      <span>{item.company}</span>
                      <h3>{item.role}</h3>
                    </div>
                    <BriefcaseBusiness aria-hidden="true" />
                  </div>
                  <p className="experience-summary">{item.summary}</p>
                  <ul>
                    {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="opensource" className="page-section open-source-section">
          <div className="section-inner">
            <SectionHeading
              number="04"
              eyebrow="Open-source signal"
              title="Work accepted beyond my own repositories."
              copy="Contributions are the clearest proof of navigating an unfamiliar codebase, responding to review, and shipping within another team's standards."
            />

            <div className="contribution-layout">
              <div className="contribution-grid">
                {openSource.map((item, index) => (
                  <article key={item.title} className="contribution-card">
                    <GitPullRequest aria-hidden="true" />
                    <span>0{index + 1}</span>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </article>
                ))}
              </div>

              <aside className="education-card">
                <GraduationCap aria-hidden="true" />
                <p>{education.graduation}</p>
                <h3>{education.degree}</h3>
                <span>{education.school}</span>
                <strong>CGPA {education.cgpa}</strong>
                <ul>
                  {achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
                </ul>
                <a href={socialLinks.certificates} target="_blank" rel="noreferrer">
                  <Award aria-hidden="true" />
                  View certificates
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </aside>
            </div>
          </div>
        </section>

        <Contact />
      </main>

      <Footer />
    </div>
  );
}

function Header({
  activeSection,
  menuOpen,
  setMenuOpen,
}: {
  activeSection: string;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}) {
  return (
    <header className="site-header">
      <a href="#top" className="brand" aria-label="Tejas More home" onClick={() => setMenuOpen(false)}>
        <span className="brand-symbol"><InfinityIcon aria-hidden="true" /></span>
        <span><strong>TEJAS</strong><small>MORE.DEV</small></span>
      </a>

      <button
        type="button"
        className="menu-button"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      <nav className={menuOpen ? 'is-open' : ''} aria-label="Primary navigation">
        {navItems.map((item) => {
          const id = item.href.slice(1);
          return (
            <a
              key={item.href}
              href={item.href}
              className={activeSection === id ? 'is-active' : ''}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          );
        })}
        <a className="nav-contact" href={`mailto:${profile.email}`} onClick={() => setMenuOpen(false)}>
          Let's talk <ArrowUpRight aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero-section">
      <div className="hero-art" aria-hidden="true">
        <img src="/assets/anime-energy-hero.webp" alt="" />
        <div className="hero-art-vignette" />
        <div className="energy-ring energy-ring-one" />
        <div className="energy-ring energy-ring-two" />
      </div>

      <div className="hero-inner">
        <div className="hero-copy">
          <div className="status-pill">
            <span />
            System online
            <i>// portfolio 2026</i>
          </div>
          <p className="hero-kicker">Full-stack products × backend systems × enterprise automation</p>
          <h1>
            I build systems<br />
            <span>without limits.</span>
          </h1>
          <p className="hero-summary">
            {profile.role} building MERN products, secure Java platforms, resilient integrations, and automated delivery flows that hold up in production.
          </p>

          <div className="hero-actions">
            <a className="primary-button" href="#projects">
              Explore my work <ChevronRight aria-hidden="true" />
            </a>
            <a
              className="secondary-button"
              href={profile.resumePath}
              download="Tejas_More_Software_Developer_Resume.pdf"
            >
              <Download aria-hidden="true" /> Download Java resume
            </a>
          </div>

          <div className="hero-socials" aria-label="Social profiles">
            <span>CONNECT</span>
            <a href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
            <a href={socialLinks.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode"><Code2 /></a>
          </div>
        </div>

        <div className="hero-character-label" aria-hidden="true">
          <span>FIELD // 01</span>
          <strong>INFINITE<br />BUILD MODE</strong>
        </div>

        <div className="hero-stats" aria-label="Career highlights">
          {heroStats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="scroll-signal" aria-hidden="true">
        <span>Scroll to enter</span><i />
      </div>
    </section>
  );
}

function SectionHeading({
  number,
  eyebrow,
  title,
  copy,
}: {
  number: string;
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <div className="section-heading">
      <div className="section-index"><span>{number}</span><i /></div>
      <div>
        <p>{eyebrow}</p>
        <h2>{title}</h2>
        <span>{copy}</span>
      </div>
    </div>
  );
}

function ProjectCard({ project, featured }: { project: Project; featured: boolean }) {
  const Icon = projectIcons[project.icon];
  return (
    <article className={`project-card accent-${project.accent} ${featured ? 'is-featured' : ''}`}>
      <div className="project-card-top">
        <div className="project-icon"><Icon aria-hidden="true" /></div>
        <div className="project-signal">
          <span>{project.categories.join(' / ')}</span>
          <i />
          <small>{project.signal}</small>
        </div>
        <Orbit className="project-orbit" aria-hidden="true" />
      </div>

      <h3>{project.title}</h3>
      <p className="project-summary">{project.summary}</p>

      <div className="project-metrics">
        {project.metrics.map((metric) => <span key={metric}>{metric}</span>)}
      </div>

      <div className="project-impact">
        <Zap aria-hidden="true" />
        <p>{project.impact}</p>
      </div>

      <div className="project-stack">
        {project.stack.map((item) => <span key={item}>{item}</span>)}
      </div>

      <div className="project-links">
        {project.links.length ? project.links.map((link) => (
          <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
            {link.label} <ArrowUpRight aria-hidden="true" />
          </a>
        )) : (
          <span><ExternalLink aria-hidden="true" /> Private case study</span>
        )}
      </div>
    </article>
  );
}

function Contact() {
  return (
    <section id="contact" className="page-section contact-section">
      <div className="contact-orbit" aria-hidden="true"><InfinityIcon /></div>
      <div className="section-inner contact-inner">
        <p><Sparkles aria-hidden="true" /> Open channel</p>
        <h2>Have a difficult system<br />that needs a calm engineer?</h2>
        <span>I'm open to backend, Java, platform, and Business Central opportunities.</span>
        <div className="contact-actions">
          <a className="primary-button" href={`mailto:${profile.email}`}>
            <Mail aria-hidden="true" /> Start a conversation
          </a>
          <a className="secondary-button" href={socialLinks.linkedin} target="_blank" rel="noreferrer">
            <Linkedin aria-hidden="true" /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <InfinityIcon aria-hidden="true" />
        <span>Designed and engineered by Tejas More.</span>
      </div>
      <a href="#top">Return to origin <ArrowUpRight aria-hidden="true" /></a>
    </footer>
  );
}

export default App;
