export type Lang = "es" | "en";

// Spanish (es-MX, tú) is the default language; English lives under /en/.
export const ui = {
  es: {
    title: "Oscar Galvan | Desarrollador web freelance",
    description: "Desarrollador freelance: sitios y aplicaciones web rápidos y bien cuidados para pequeños negocios.",
    nav: { work: "Trabajo", services: "Servicios", about: "Sobre mí", contact: "Contacto" },
    switchTo: { label: "EN", name: "Read in English", href: "/en/" },
    hero: {
      eyebrow: "Desarrollador freelance",
      title: "Creo sitios web rápidos y bien cuidados para pequeños negocios.",
      lead: "Sitios y aplicaciones web, del diseño al lanzamiento. Una sola persona con quien hablar, sin intermediarios.",
      cta: "Trabajemos juntos",
      ctaWork: "Ver mi trabajo",
    },
    work: {
      eyebrow: "Trabajo seleccionado",
      title: "Proyectos recientes",
      visit: "Visitar sitio",
      shots: ["Página de inicio de Tecito Conmigo: título «Talleres de arte para crear juntos» y fotos de los talleres", "Página de un taller con galería de fotos, precio, próxima fecha y botón para reservar"],
      tecito:
        "Sitio web de un estudio de talleres de arte en Monterrey: reservación de talleres, cuentas de clientes y un panel de administración. Cobra pagos dentro del sitio con Stripe, usa un CMS (Sanity) para que el equipo edite el contenido por su cuenta y envía correos electrónicos.",
    },
    services: {
      eyebrow: "Servicios",
      title: "Cómo puedo ayudarte",
      items: [
        { title: "Sitios web", text: "Sitios rápidos y atractivos que convierten visitas en clientes." },
        { title: "Aplicaciones web", text: "Paneles, sistemas de reservaciones y software interno." },
        { title: "Arreglos y mejoras", text: "¿Tu sitio está lento, roto o desactualizado? Yo me encargo." },
      ],
    },
    about: {
      eyebrow: "Sobre mí",
      title: "Hola, soy Oscar.",
      text: "Aquí va un párrafo corto y humano sobre quién eres y cómo trabajas.",
      toolbox: "Herramientas",
    },
    contact: {
      eyebrow: "Contacto",
      title: "¿Tienes un proyecto en mente?",
      text: "Cuéntame qué estás construyendo y te respondo en uno o dos días.",
    },
  },
  en: {
    title: "Oscar Galvan | Freelance web developer",
    description: "Freelance developer building fast, polished websites and web apps for small businesses.",
    nav: { work: "Work", services: "Services", about: "About", contact: "Contact" },
    switchTo: { label: "ES", name: "Leer en español", href: "/" },
    hero: {
      eyebrow: "Freelance developer",
      title: "I build fast, polished websites for small businesses.",
      lead: "Websites and web apps, from design to launch. One person to talk to, no agency overhead.",
      cta: "Work with me",
      ctaWork: "See my work",
    },
    work: {
      eyebrow: "Selected work",
      title: "Recent projects",
      visit: "Visit site",
      shots: ["Tecito Conmigo home page: the headline «Talleres de arte para crear juntos» and photos from the workshops", "A workshop page with a photo gallery, price, next date and a booking button"],
      tecito:
        "Website for a Monterrey art-workshop studio: workshop booking, customer accounts and an admin panel. It takes payments in-site with Stripe, uses a CMS (Sanity) so the team can edit content themselves, and sends emails.",
    },
    services: {
      eyebrow: "Services",
      title: "How I can help",
      items: [
        { title: "Websites", text: "Fast, good-looking sites that turn visitors into customers." },
        { title: "Web apps", text: "Dashboards, booking tools and internal software." },
        { title: "Fixes & upgrades", text: "Slow, broken or outdated site? I'll sort it." },
      ],
    },
    about: {
      eyebrow: "About",
      title: "Hi, I'm Oscar.",
      text: "A short, human paragraph about who you are and how you work goes here.",
      toolbox: "Toolbox",
    },
    contact: {
      eyebrow: "Contact",
      title: "Have a project in mind?",
      text: "Tell me what you're building and I'll reply within a day or two.",
    },
  },
} as const;

export const getLang = (locale: string | undefined): Lang => (locale === "en" ? "en" : "es");
