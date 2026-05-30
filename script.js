export const profile = {
  name: "Matheus Neumann Silva",
  role: "Junior Full-Stack Developer",
  shortDescription:
    "I build responsive websites and small web applications while improving my skills through real projects, practical challenges, and consistent study.",
  githubUrl: "https://github.com/MatheusNeumannSilva",
  whatsappUrl: "https://wa.me/5541999064230",
  email: "neumannmatheusdev@gmal.com",
  gmailComposeUrl: "https://mail.google.com/mail/?view=cm&to=neumannmatheusdev%40gmal.com"
};

export const navLinks = [
  { label: "About", href: "#sobre" },
  { label: "Skills", href: "#habilidades" }
];

export const baseCards = [
  {
    title: "Responsive layout",
    text: "Building pages that work well on desktop, tablet, and mobile screens."
  },
  {
    title: "Readable code",
    text: "Keeping structure, class names, and components clear enough to maintain."
  },
  {
    title: "Step-by-step growth",
    text: "Improving through practical projects, reviews, and consistent iteration."
  }
];

export const projects = [
  {
    title: "Institutional Website for a Marble Company",
    description:
      "A business website created for a marble and granite company, focused on presenting services, showing previous work, and making quote requests easier for potential clients.",
    technologies: ["TypeScript", "Node.js", "Vercel", "Responsive UI"],
    githubUrl: "",
    demoUrl: "https://www.ferminomarmoresegranitos.com.br/",
    slides: [
      {
        image: "/project-covers/marble-home.png",
        label: "Homepage preview"
      },
      {
        image: "/project-covers/marble-budget.png",
        label: "Budget form preview"
      }
    ]
  },
  {
    title: "Custom Linktree",
    description:
      "A personalized link page built to practice responsive layout, theme switching, spacing, and simple JavaScript interactions.",
    technologies: ["HTML", "CSS", "JavaScript", "Responsive UI"],
    githubUrl: "https://github.com/MatheusNeumannSilva/projeto-rocket-seat",
    demoUrl: "https://matheusneumannsilva.github.io/projeto-rocket-seat/",
    slides: [
      {
        image: "/project-covers/linktree-dark.png",
        label: "Dark theme preview"
      },
      {
        image: "/project-covers/linktree-light.png",
        label: "Light theme preview"
      }
    ]
  },
  {
    title: "Quiz Game",
    description:
      "A small quiz application built to practice DOM manipulation, question flow, score tracking, and user feedback with JavaScript.",
    technologies: ["HTML", "CSS", "JavaScript", "Responsive UI"],
    githubUrl: "https://github.com/MatheusNeumannSilva/quiz-game",
    demoUrl: "https://matheusneumannsilva.github.io/quiz-game/",
    slides: [
      {
        image: "/project-covers/quiz-start.png",
        label: "Start screen preview"
      },
      {
        image: "/project-covers/quiz-question.png",
        label: "Question screen preview"
      },
      {
        image: "/project-covers/quiz-correct.png",
        label: "Correct answer preview"
      }
    ]
  },
  {
    title: "Responsive Landing Page for a Barbershop",
    description:
      "My first complete landing page, built to practice page structure, responsive design, visual hierarchy, and direct contact actions for a local business.",
    technologies: ["HTML", "CSS", "JavaScript", "Vercel", "Responsive UI"],
    githubUrl: "https://github.com/MatheusNeumannSilva/projeto-agendamentos-barbearia",
    demoUrl: "https://matheusneumannsilva.github.io/projeto-agendamentos-barbearia/",
    slides: [
      {
        image: "/project-covers/barber-hero.png",
        label: "Hero section preview"
      },
      {
        image: "/project-covers/barber-about.png",
        label: "About section preview"
      },
      {
        image: "/project-covers/barber-gallery.png",
        label: "Gallery section preview"
      }
    ]
  }
];
