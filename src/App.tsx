import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Bot,
  Briefcase,
  Cloud,
  Code2,
  Cpu,
  Database,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Newspaper,
  PackageCheck,
  PlaySquare,
  Rocket,
  Satellite,
  Server,
  ShieldCheck,
  Trophy,
  Workflow,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { useEffect, useMemo, useState, type CSSProperties, type PointerEvent } from 'react';
import {
  achievements,
  certificateLink,
  education,
  experience,
  heroStats,
  profile,
  projects,
  skillGroups,
  socialLinks,
  type Project,
  type SkillGroup,
} from './content/portfolio';

const navItems = [
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

const projectIcons: Record<Project['icon'], LucideIcon> = {
  bot: Bot,
  commerce: PackageCheck,
  api: Workflow,
  security: BadgeCheck,
  blog: Newspaper,
  media: PlaySquare,
};

const skillIcons: Record<SkillGroup['icon'], LucideIcon> = {
  server: Server,
  frontend: Code2,
  data: Database,
  devops: Cloud,
  fundamentals: Cpu,
};

const orbitPositions = [
  { left: '50%', top: '6%', depth: '14px' },
  { left: '85%', top: '23%', depth: '18px' },
  { left: '86%', top: '69%', depth: '11px' },
  { left: '50%', top: '94%', depth: '16px' },
  { left: '14%', top: '69%', depth: '10px' },
  { left: '15%', top: '23%', depth: '17px' },
];

function App() {
  const [activeProjectId, setActiveProjectId] = useState(projects[0].id);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const activeProject = useMemo(
    () => projects.find((project) => project.id === activeProjectId) ?? projects[0],
    [activeProjectId],
  );

  useEffect(() => {
    const targetId = window.location.hash.slice(1);
    if (!targetId) {
      return;
    }

    const scrollToHashTarget = () => {
      const target = document.getElementById(targetId);
      if (!target) {
        return;
      }

      const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0;
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerHeight - 12);
      const previousScrollBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo({ top, behavior: 'auto' });
      document.documentElement.style.scrollBehavior = previousScrollBehavior;
    };

    window.requestAnimationFrame(scrollToHashTarget);
    const timeoutId = window.setTimeout(scrollToHashTarget, 450);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const handleOrbitMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPointer({
      x: ((event.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((event.clientY - rect.top) / rect.height - 0.5) * 2,
    });
  };

  const orbitStyle = {
    '--mx': pointer.x.toFixed(3),
    '--my': pointer.y.toFixed(3),
  } as CSSProperties;

  return (
    <div className="space-app">
      <div className="starfield" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <section id="projects" className="page-section">
          <div className="section-inner">
            <SectionHeading
              eyebrow="Selected missions"
              title="Project systems with real engineering surfaces."
              copy="A curated orbit of pinned public projects from the GitHub profile, focused on backend systems, practical web apps, and product-facing interfaces."
            />
            <div className="project-deck">
              <div
                className="orbit-shell hidden xl:block"
                style={orbitStyle}
                onPointerMove={handleOrbitMove}
                onPointerLeave={() => setPointer({ x: 0, y: 0 })}
              >
                <div className="orbit-stage" aria-label="Interactive project orbit">
                  <div className="orbit-ring orbit-ring-a" />
                  <div className="orbit-ring orbit-ring-b" />
                  <div className="orbit-ring orbit-ring-c" />
                  <div className="orbit-core">
                    <Satellite aria-hidden="true" />
                    <span>Project Orbit</span>
                    <strong>{activeProject.shortTitle}</strong>
                  </div>
                  {projects.map((project, index) => {
                    const Icon = projectIcons[project.icon];
                    const position = orbitPositions[index];
                    return (
                      <button
                        key={project.id}
                        className={`orbit-node ${project.id === activeProjectId ? 'is-active' : ''}`}
                        style={
                          {
                            left: position.left,
                            top: position.top,
                            '--depth': position.depth,
                          } as CSSProperties
                        }
                        type="button"
                        aria-pressed={project.id === activeProjectId}
                        onClick={() => setActiveProjectId(project.id)}
                      >
                        <Icon aria-hidden="true" />
                        <span>{project.shortTitle}</span>
                        <small>{project.signal}</small>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mission-log xl:hidden">
                {projects.map((project) => {
                  const Icon = projectIcons[project.icon];
                  return (
                    <article
                      key={project.id}
                      className={`mission-log-card ${project.id === activeProjectId ? 'is-active' : ''}`}
                      tabIndex={0}
                      onFocus={() => setActiveProjectId(project.id)}
                      onMouseEnter={() => setActiveProjectId(project.id)}
                    >
                      <div className="mission-log-icon">
                        <Icon aria-hidden="true" />
                      </div>
                      <div>
                        <p>{project.signal}</p>
                        <h3>{project.title}</h3>
                        <span>{project.summary}</span>
                      </div>
                    </article>
                  );
                })}
              </div>

              <ProjectPanel project={activeProject} />
            </div>
          </div>
        </section>

        <section id="skills" className="page-section section-band">
          <div className="section-inner">
            <SectionHeading
              eyebrow="Skills constellation"
              title="Strongest around backend, real-time systems, and product delivery."
              copy="The stack is deliberately practical: APIs, queues, databases, auth, React frontends, and containerized developer workflows."
            />
            <div className="skills-grid">
              {skillGroups.map((group) => {
                const Icon = skillIcons[group.icon];
                return (
                  <article key={group.title} className="skill-card">
                    <div className="skill-card-header">
                      <Icon aria-hidden="true" />
                      <h3>{group.title}</h3>
                    </div>
                    <div className="skill-cloud">
                      {group.skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="experience" className="page-section">
          <div className="section-inner">
            <SectionHeading
              eyebrow="Experience timeline"
              title="Business Central automation and integration work in production context."
              copy="Current work centers on backend automation, REST integrations, Docker-backed testing, and Microsoft Business Central extensions."
            />
            <div className="timeline">
              {experience.map((item) => (
                <article key={`${item.company}-${item.role}`} className="timeline-item">
                  <div className="timeline-marker" aria-hidden="true" />
                  <div className="timeline-content">
                    <div className="timeline-head">
                      <div>
                        <p>{item.period}</p>
                        <h3>{item.role}</h3>
                        <span>
                          {item.company} · {item.location}
                        </span>
                      </div>
                      <Briefcase aria-hidden="true" />
                    </div>
                    <ul>
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="page-section section-band">
          <div className="section-inner">
            <SectionHeading
              eyebrow="Education and achievements"
              title="Engineering foundation backed by consistent problem solving."
              copy="Formal electronics and telecommunications training, paired with daily algorithm practice and applied project work."
            />
            <div className="education-grid">
              <article className="education-panel">
                <GraduationCap aria-hidden="true" />
                <p>{education.graduation}</p>
                <h3>{education.degree}</h3>
                <span>{education.school}</span>
                <strong>CGPA {education.cgpa}</strong>
              </article>
              <article id="achievements" className="achievement-panel">
                <Trophy aria-hidden="true" />
                <h3>Achievements</h3>
                <ul>
                  {achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>
                <a href={certificateLink.href} className="inline-link">
                  <Award aria-hidden="true" />
                  {certificateLink.label}
                </a>
              </article>
            </div>
          </div>
        </section>

        <Contact />
      </main>
    </div>
  );
}

function Header() {
  return (
    <header className="site-header">
      <a href="#top" className="brand-mark" aria-label="Tejas More home">
        <Rocket aria-hidden="true" />
        <span>{profile.name}</span>
      </a>
      <nav aria-label="Primary navigation">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero-shell">
      <div className="hero-content">
        <p className="eyebrow">
          <Zap aria-hidden="true" />
          <span>{profile.focus}</span>
        </p>
        <h1>{profile.name}</h1>
        <p className="hero-subtitle">
          {profile.role} building scalable backend systems, real-time applications, and full-stack
          web products with a practical systems mindset.
        </p>
        <div className="hero-actions" aria-label="Primary links">
          <a className="action-button primary" href={`mailto:${profile.email}`}>
            <Mail aria-hidden="true" />
            Contact
          </a>
          <a className="action-button secondary" href={profile.resumePath} download>
            <Download aria-hidden="true" />
            Resume
          </a>
          <a className="action-button secondary" href={socialLinks.github} target="_blank" rel="noreferrer">
            <Github aria-hidden="true" />
            GitHub
          </a>
        </div>
        <div className="mission-strip" aria-label="Profile summary">
          {heroStats.map((stat) => (
            <div key={stat.label} className="mission-tile">
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
            </div>
          ))}
        </div>
      </div>
      <div className="hero-readout" aria-hidden="true">
        <span>MISSION</span>
        <strong>{profile.handle}</strong>
        <small>Backend · Realtime · Full-stack</small>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return (
    <div className="section-heading">
      <p>{eyebrow}</p>
      <h2>{title}</h2>
      <span>{copy}</span>
    </div>
  );
}

function ProjectPanel({ project }: { project: Project }) {
  const Icon = projectIcons[project.icon];

  return (
    <article className="active-project-panel" aria-live="polite">
      <div className="active-project-top">
        <div className="project-emblem">
          <Icon aria-hidden="true" />
        </div>
        <div>
          <p>{project.signal}</p>
          <h3>{project.title}</h3>
        </div>
      </div>
      <p className="project-summary">{project.summary}</p>
      <div className="impact-line">
        <ShieldCheck aria-hidden="true" />
        <span>{project.impact}</span>
      </div>
      <div className="stack-list" aria-label={`${project.title} stack`}>
        {project.stack.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <ul className="proof-list">
        {project.proof.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {project.link ? (
        <a className="inline-link" href={project.link} target="_blank" rel="noreferrer">
          {project.linkLabel ?? 'Open project'}
          <ArrowUpRight aria-hidden="true" />
        </a>
      ) : (
        <span className="private-note">
          <ExternalLink aria-hidden="true" />
          Link available on request
        </span>
      )}
    </article>
  );
}

function Contact() {
  return (
    <section id="contact" className="page-section contact-section">
      <div className="section-inner">
        <div className="contact-panel">
          <div>
            <p className="eyebrow">
              <Satellite aria-hidden="true" />
              <span>Contact dock</span>
            </p>
            <h2>Open to backend, platform, and full-stack engineering conversations.</h2>
            <span>
              Reach Tejas through email or the public engineering profiles below. Phone contact is
              intentionally omitted from the public site.
            </span>
          </div>
          <div className="contact-links">
            <a href={`mailto:${profile.email}`}>
              <Mail aria-hidden="true" />
              Email
            </a>
            <a href={socialLinks.github} target="_blank" rel="noreferrer">
              <Github aria-hidden="true" />
              GitHub
            </a>
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer">
              <Linkedin aria-hidden="true" />
              LinkedIn
            </a>
            <a href={socialLinks.leetcode} target="_blank" rel="noreferrer">
              <Code2 aria-hidden="true" />
              LeetCode
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default App;
