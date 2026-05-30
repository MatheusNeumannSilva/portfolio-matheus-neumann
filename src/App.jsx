import { useEffect, useState } from "react";
import { baseCards, navLinks, profile, projects } from "../script.js";

function ArrowIcon({ direction }) {
  const points = direction === "previous" ? "15 6 9 12 15 18" : "9 6 15 12 9 18";

  return (
    <svg className={`arrow-icon arrow-icon--${direction}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={`M${points}`} />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg className="close-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M8 8L16 16M16 8L8 16" />
    </svg>
  );
}

function ProjectPreview({ slide, title, onPreviewOpen }) {
  return (
    <button
      className="project-preview"
      type="button"
      onClick={onPreviewOpen}
      aria-label={`Open larger preview of ${title}: ${slide.label}`}
    >
      <img
        className="project-preview__image"
        src={slide.image}
        alt={`Preview of ${title}: ${slide.label}`}
        loading="lazy"
      />
    </button>
  );
}

function useScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const elements = document.querySelectorAll(".reveal-on-scroll");

    root.classList.add("reveal-enabled");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return () => root.classList.remove("reveal-enabled");
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.16 }
    );

    elements.forEach((element, index) => {
      element.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 80}ms`);
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      root.classList.remove("reveal-enabled");
    };
  }, []);
}

function ProjectCard({ project, className = "" }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPreviewExpanded, setIsPreviewExpanded] = useState(false);
  const slide = project.slides[currentSlide];
  const hasMultipleSlides = project.slides.length > 1;
  const projectTitleId = `project-${project.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}`;

  function showNextSlide() {
    setCurrentSlide((current) => (current + 1) % project.slides.length);
  }

  function showPreviousSlide() {
    setCurrentSlide((current) => (current - 1 + project.slides.length) % project.slides.length);
  }

  useEffect(() => {
    if (!isPreviewExpanded) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsPreviewExpanded(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isPreviewExpanded]);

  return (
    <>
      <article className={`project-card ${className}`.trim()} aria-labelledby={projectTitleId}>
        <div className="project-card__media">
          <ProjectPreview
            slide={slide}
            title={project.title}
            onPreviewOpen={() => setIsPreviewExpanded(true)}
          />

          {hasMultipleSlides && (
            <button
              className="project-card__nav project-card__nav--previous"
              type="button"
              onClick={showPreviousSlide}
              aria-label={`View previous preview for ${project.title}`}
            >
              <ArrowIcon direction="previous" />
            </button>
          )}

          {hasMultipleSlides && (
            <button
              className="project-card__nav project-card__nav--next"
              type="button"
              onClick={showNextSlide}
              aria-label={`View next preview for ${project.title}`}
            >
              <ArrowIcon direction="next" />
            </button>
          )}

          {hasMultipleSlides && (
            <p className="project-card__counter" aria-live="polite">
              {currentSlide + 1} / {project.slides.length}
            </p>
          )}
        </div>

        <div className="project-card__body">
          <h3 className="project-card__title" id={projectTitleId}>{project.title}</h3>
          <p className="project-card__description">{project.description}</p>

          <ul className="project-card__tech-list" aria-label={`Technologies used in ${project.title}`}>
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>

          <div className="project-card__actions">
            {project.githubUrl ? (
              <a
                className="button button--secondary project-card__button"
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`View GitHub repository for ${project.title}`}
              >
                GitHub
              </a>
            ) : (
              <span className="button button--disabled project-card__button" aria-disabled="true">
                GitHub soon
              </span>
            )}
            <a
              className="button button--primary project-card__button"
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`View live demo for ${project.title}`}
            >
              Demo
            </a>
          </div>
        </div>
      </article>

      {isPreviewExpanded && (
        <div
          className="project-preview-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Large preview of ${project.title}: ${slide.label}`}
          onClick={() => setIsPreviewExpanded(false)}
        >
          <button
            className="project-preview-lightbox__close"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setIsPreviewExpanded(false);
            }}
            aria-label="Close larger preview"
          >
            <CloseIcon />
          </button>

          <div className="project-preview-lightbox__content">
            {hasMultipleSlides && (
              <button
                className="project-preview-lightbox__nav project-preview-lightbox__nav--previous"
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showPreviousSlide();
                }}
                aria-label={`View previous enlarged preview for ${project.title}`}
              >
                <ArrowIcon direction="previous" />
              </button>
            )}

            <img
              className="project-preview-lightbox__image"
              src={slide.image}
              alt={`Large preview of ${project.title}: ${slide.label}`}
              onClick={(event) => event.stopPropagation()}
            />

            {hasMultipleSlides && (
              <button
                className="project-preview-lightbox__nav project-preview-lightbox__nav--next"
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showNextSlide();
                }}
                aria-label={`View next enlarged preview for ${project.title}`}
              >
                <ArrowIcon direction="next" />
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function App() {
  const currentYear = new Date().getFullYear();
  useScrollReveal();

  return (
    <div className="page">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="container site-header__content">
          <div className="site-header__right">
            <nav className="site-header__nav" aria-label="Main navigation">
              {navLinks.map((link) => (
                <a className="site-header__link" href={link.href} key={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main id="main-content">
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="container hero__content">
            <div className="hero__intro reveal-on-scroll">
              <p className="hero__eyebrow">Hi, I'm</p>
              <h1 className="hero__name" id="hero-title">
                <span>Matheus</span> <span>Neumann</span> <span>Silva</span>
              </h1>
              <p className="hero__role">{profile.role}</p>
              <p className="hero__description">{profile.shortDescription}</p>

              <div className="hero__actions">
                <a className="button button--primary" href="#projetos">
                  View Projects
                </a>
              </div>
            </div>

            <aside className="hero__availability reveal-on-scroll" aria-labelledby="availability-title">
              <p className="hero__availability-label">Stack & contact</p>
              <h2 className="hero__availability-title" id="availability-title">
                Tools I use to build responsive web projects.
              </h2>

              <ul className="hero__stack-list" aria-label="Main technologies">
                <li>HTML</li>
                <li>CSS</li>
                <li>JavaScript</li>
                <li>React</li>
                <li>Node</li>
              </ul>

              <div className="hero__availability-links">
                <a
                  className="button button--secondary button--compact"
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="View Matheus Neumann Silva on GitHub"
                >
                  GitHub
                </a>
                <a
                  className="button button--secondary button--compact"
                  href={profile.gmailComposeUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open Gmail to email ${profile.email}`}
                >
                  Email
                </a>
                <a
                  className="button button--primary button--compact"
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Contact me on WhatsApp"
                >
                  WhatsApp
                </a>
              </div>
            </aside>
          </div>
        </section>

        <section className="section" id="sobre" aria-labelledby="sobre-title">
          <div className="container">
            <div className="about">
              <div className="section__header reveal-on-scroll">
                <p className="section__label">About me</p>
                <h2 className="section__title" id="sobre-title">
                  Growing through practical projects and real-world experience.
                </h2>
              </div>

              <div className="about__content reveal-on-scroll">
                <p className="about__text">
                  My name is Matheus Neumann Silva. I am a junior developer in progress, focused on building
                  real projects and improving my code with each new challenge. I work with HTML, CSS,
                  JavaScript, React, and Node.js, always trying to keep my projects organized, responsive, and
                  easy to understand.
                </p>
                <p className="about__text">
                  At this stage, I am looking for junior opportunities and simple freelance projects where I
                  can contribute with commitment, learn from real requirements, and deliver functional web
                  experiences. My goal is to grow consistently, write better code, and build projects that are
                  useful beyond practice.
                </p>

                <div className="about__skills">
                  <p className="about__skills-title">Skills</p>
                  <ul className="about__skills-list">
                    <li>HTML</li>
                    <li>CSS</li>
                    <li>JavaScript</li>
                    <li>React</li>
                    <li>Node</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="habilidades" aria-labelledby="habilidades-title">
          <div className="container">
            <div className="section__header reveal-on-scroll">
              <p className="section__label">Skills</p>
              <h2 className="section__title" id="habilidades-title">
                Skills I am building through practice.
              </h2>
            </div>

            <div className="placeholder-grid">
              {baseCards.map((card) => (
                <article className="placeholder-card reveal-on-scroll" key={card.title}>
                  <h3 className="placeholder-card__title">{card.title}</h3>
                  <p className="placeholder-card__text">{card.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="projetos" aria-labelledby="projetos-title">
          <div className="container">
            <div className="section__header projects__header reveal-on-scroll">
              <p className="section__label">Projects</p>
              <h2 className="section__title" id="projetos-title">
                Practical work built while learning, testing, and improving.
              </h2>
              <p className="section__text">
                These projects show my current level as a developer: responsive layouts, JavaScript
                interactions, deployment practice, and attention to structure. They are part of my learning
                path and also examples of what I can already build for simple freelance needs.
              </p>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <ProjectCard project={project} key={project.title} />
              ))}
            </div>
          </div>
        </section>

      </main>

      <footer className="site-footer">
        <div className="container site-footer__content">
          <p>&copy; {currentYear} {profile.name}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
