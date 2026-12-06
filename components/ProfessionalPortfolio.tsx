"use client";

import { portfolioContent } from "@/content/portfolio";
import { useLocale } from "@/lib/locale";

export function ProfessionalPortfolio() {
  const { locale, setLocale } = useLocale();
  const c = portfolioContent[locale];

  const navItems = [
    { href: "#work", label: c.nav.work },
    { href: "#experience", label: c.nav.experience },
    { href: "#about", label: c.nav.about },
    { href: "#skills", label: c.nav.skills },
  ];

  return (
    <div className="portfolio-shell" lang={locale}>
      <a className="portfolio-skip" href="#main">
        {c.labels.skip}
      </a>

      <header className="portfolio-header">
        <div className="portfolio-container portfolio-nav">
          <a className="portfolio-brand" href="#top" aria-label="Sat Panha — home">
            <span className="portfolio-brand-mark">SP</span>
            <span className="portfolio-brand-name">Sat Panha</span>
          </a>

          <nav className="portfolio-nav-links" aria-label="Main navigation">
            {navItems.map((item) => (
              <a href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="portfolio-nav-actions">
            <div className="portfolio-locale" role="group" aria-label="Language">
              <button
                type="button"
                onClick={() => setLocale("en")}
                aria-pressed={locale === "en"}
                lang="en"
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLocale("km")}
                aria-pressed={locale === "km"}
                lang="km"
              >
                ខ្មែរ
              </button>
            </div>
            <a className="portfolio-nav-cta" href="#contact">
              {c.nav.contact}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="portfolio-hero" id="top">
          <div className="portfolio-container portfolio-hero-grid">
            <div className="portfolio-hero-copy">
              <p className="portfolio-eyebrow">
                <span className="portfolio-eyebrow-mark" aria-hidden="true" />
                {c.hero.eyebrow}
              </p>
              <div className="portfolio-availability">
                <span className="portfolio-availability-dot" aria-hidden="true" />
                {c.hero.availability}
              </div>
              <h1>{c.hero.headline}</h1>
              <p className="portfolio-hero-description">{c.hero.description}</p>

              <div className="portfolio-hero-actions">
                <a className="portfolio-button-primary" href="#work">
                  {c.hero.primaryCta}
                  <span aria-hidden="true">↘</span>
                </a>
                <a className="portfolio-button-secondary" href="#contact">
                  {c.hero.secondaryCta}
                  <span aria-hidden="true">↗</span>
                </a>
              </div>

              <div className="portfolio-hero-meta">
                <span>{c.hero.location}</span>
                <span className="portfolio-meta-divider" aria-hidden="true" />
                <span>{c.hero.education}</span>
              </div>
            </div>

            <aside className="portfolio-focus-card" aria-label={c.labels.focus}>
              <div className="portfolio-focus-card-top">
                <span className="portfolio-micro-label">{c.labels.focus}</span>
                <span className="portfolio-card-index">PROFILE / 2026</span>
              </div>
              <h2>{c.hero.focusTitle}</h2>
              <div className="portfolio-focus-list">
                {c.hero.focusItems.map((item, index) => (
                  <article className="portfolio-focus-item" key={item.title}>
                    <span className="portfolio-focus-number">
                      0{index + 1}
                    </span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                      <div className="portfolio-focus-tools">
                        {item.tools.map((tool) => (
                          <span key={tool}>{tool}</span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <div className="portfolio-focus-card-bottom">
                <span>{c.hero.stackLabel}</span>
                <div className="portfolio-focus-stack">
                  {c.hero.stack.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="portfolio-section portfolio-work" id="work">
          <div className="portfolio-container">
            <div className="portfolio-section-heading">
              <div>
                <p className="portfolio-section-kicker">{c.projects.eyebrow}</p>
                <h2>{c.projects.title}</h2>
              </div>
              <p className="portfolio-section-intro">{c.projects.intro}</p>
            </div>

            <div className="portfolio-project-grid">
              {c.projects.items.map((project) => (
                <article className="portfolio-project-card" key={project.id}>
                  <div className="portfolio-project-top">
                    <span className="portfolio-project-number">{project.number}</span>
                    <span className="portfolio-project-category">{project.category}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p className="portfolio-project-period">{project.period}</p>
                  <p className="portfolio-project-summary">{project.summary}</p>

                  <div className="portfolio-project-contribution">
                    <span>{c.labels.contribution}</span>
                    <p>{project.contribution}</p>
                  </div>

                  <div className="portfolio-project-stack">
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>

                  <div className="portfolio-project-footer">
                    <span>{project.note}</span>
                    {project.href ? (
                      <a href={project.href} target="_blank" rel="noreferrer">
                        {c.labels.viewRepository}
                        <span aria-hidden="true">↗</span>
                      </a>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="portfolio-section portfolio-experience" id="experience">
          <div className="portfolio-container portfolio-experience-grid">
            <div className="portfolio-section-heading portfolio-experience-heading">
              <div>
                <p className="portfolio-section-kicker">{c.experience.eyebrow}</p>
                <h2>{c.experience.title}</h2>
              </div>
              <p className="portfolio-section-intro">{c.experience.intro}</p>
            </div>

            <div className="portfolio-timeline">
              {c.experience.items.map((item, index) => (
                <article className="portfolio-timeline-item" key={item.id}>
                  <span className="portfolio-timeline-marker" aria-hidden="true" />
                  <div className="portfolio-timeline-top">
                    <span className="portfolio-timeline-index">
                      0{index + 1}
                    </span>
                    <span className="portfolio-timeline-period">{item.period}</span>
                  </div>
                  <h3>{item.role}</h3>
                  <p className="portfolio-timeline-organization">{item.organization}</p>
                  <p className="portfolio-timeline-description">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="portfolio-section portfolio-about" id="about">
          <div className="portfolio-container">
            <div className="portfolio-section-heading">
              <div>
                <p className="portfolio-section-kicker">{c.about.eyebrow}</p>
                <h2>{c.about.title}</h2>
              </div>
            </div>

            <div className="portfolio-about-grid">
              <div className="portfolio-about-copy">
                {c.about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <aside className="portfolio-about-card">
                <div className="portfolio-about-card-block">
                  <span className="portfolio-micro-label">{c.labels.education}</span>
                  <h3>{c.about.educationTitle}</h3>
                  <p>{c.about.education}</p>
                  <span className="portfolio-about-highlight">{c.about.graduation}</span>
                </div>
                <div className="portfolio-about-card-block">
                  <span className="portfolio-micro-label">{c.about.locationTitle}</span>
                  <p>{c.about.location}</p>
                </div>
                <div className="portfolio-about-card-block">
                  <span className="portfolio-micro-label">{c.about.approachTitle}</span>
                  <p>{c.about.approach}</p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="portfolio-section portfolio-skills" id="skills">
          <div className="portfolio-container">
            <div className="portfolio-section-heading">
              <div>
                <p className="portfolio-section-kicker">{c.skills.eyebrow}</p>
                <h2>{c.skills.title}</h2>
              </div>
              <p className="portfolio-section-intro">{c.skills.intro}</p>
            </div>

            <div className="portfolio-skill-grid">
              {c.skills.groups.map((group, index) => (
                <article className="portfolio-skill-card" key={group.title}>
                  <span className="portfolio-skill-index">0{index + 1}</span>
                  <h3>{group.title}</h3>
                  <div className="portfolio-skill-list">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="portfolio-contact-section" id="contact">
          <div className="portfolio-container">
            <div className="portfolio-contact-card">
              <div className="portfolio-contact-copy">
                <p className="portfolio-section-kicker">{c.contact.eyebrow}</p>
                <h2>{c.contact.title}</h2>
                <p>{c.contact.description}</p>
              </div>
              <div className="portfolio-contact-actions">
                <span className="portfolio-contact-label">{c.contact.emailLabel}</span>
                <a className="portfolio-contact-email" href={"mailto:" + c.contact.email}>
                  {c.contact.email}
                  <span aria-hidden="true">↗</span>
                </a>
                <div className="portfolio-contact-socials">
                  {c.contact.socials.map((social) => (
                    <a href={social.href} target="_blank" rel="noreferrer" key={social.label}>
                      {social.label}
                      <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="portfolio-footer">
        <div className="portfolio-container portfolio-footer-inner">
          <div>
            <p className="portfolio-footer-statement">{c.footer.statement}</p>
            <p className="portfolio-footer-note">{c.footer.builtWith}</p>
          </div>
          <div className="portfolio-footer-links">
            <a href="/mission-control/">{c.labels.threeDExperiment}</a>
            <a href="#top">{c.labels.backToTop} ↑</a>
            <span>© {new Date().getFullYear()} {c.footer.rights}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
