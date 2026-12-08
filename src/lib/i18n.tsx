"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";

export type Lang = "fr" | "en";

const fr = {
  nav: {
    menu: "Menu",
    book: "Réserver",
    close: "Fermer",
    home: "Accueil",
    links: [
      { href: "/services", label: "Services" },
      { href: "/notre-art", label: "Notre art" },
      { href: "/reserver", label: "Réserver" },
      { href: "/lookbook", label: "Lookbook" },
      { href: "/contact", label: "Contact" },
    ],
  },
  home: {
    heroAlt: "L'intérieur du salon Pause Barbier",
    title: "Pause Barbier, barbier à Montréal",
    tagline: "Barbier · Montréal",
  },
  menu: {
    book: "Réserver",
    services: "Services",
    craft: "Notre art",
    lookbook: "Lookbook",
    contact: "Contact",
  },
  services: {
    eyebrow: "Services & tarifs",
    title: "Services",
    intro: "Chaque service commence par une conversation : on vous écoute et on vous conseille avant de commencer.",
    taxes: "Tarifs indicatifs, taxes en sus.",
    groups: [
      {
        category: "Coupes",
        items: [
          { name: "Coupe classique", detail: "Ciseaux ou tondeuse, lavage et coiffage", time: "45 min", price: 40 },
          { name: "Dégradé", detail: "Fondu précis, contours au rasoir", time: "45 min", price: 45 },
          { name: "Coupe enfant", detail: "12 ans et moins", time: "30 min", price: 28 },
          { name: "Rasage de tête", detail: "Serviette chaude et rasoir droit", time: "40 min", price: 38 },
        ],
      },
      {
        category: "Barbe",
        items: [
          { name: "Taille de barbe", detail: "Mise en forme et contours", time: "30 min", price: 25 },
          { name: "Rasage traditionnel", detail: "Serviettes chaudes, mousse, rasoir droit", time: "45 min", price: 42 },
          { name: "Barbe sculptée", detail: "Design, lignes au rasoir, huile de finition", time: "40 min", price: 32 },
        ],
      },
      {
        category: "Combos & soins",
        items: [
          { name: "Coupe + barbe", detail: "Le service complet", time: "75 min", price: 65 },
          { name: "La Pause", detail: "Coupe, barbe, soin visage et massage du cuir chevelu", time: "90 min", price: 85 },
          { name: "Soin visage", detail: "Nettoyage, exfoliation, masque", time: "25 min", price: 30 },
        ],
      },
    ],
  },
  art: {
    eyebrow: "Notre art",
    title: "Le métier",
    imageAlt: "Un barbier taille la barbe d'un client",
    kicker: "Le salon",
    heading: "Un barbier de quartier,",
    headingEm: "à Montréal.",
    paragraphs: [
      "Pause Barbier veut offrir à chaque client un moment pour lui, dans un fauteuil confortable, avec une équipe qui connaît son métier.",
      "Texte de présentation à venir : l'histoire du salon et de son équipe.",
    ],
    values: [
      { n: "01", title: "Le geste", text: "Ciseaux, tondeuse et rasoir droit, selon les techniques classiques du métier." },
      { n: "02", title: "Le temps", text: "Chaque rendez-vous prévoit le temps de discuter avant de commencer, et celui de soigner la finition." },
      { n: "03", title: "Le lieu", text: "Marbre noir, lumière blanche et verdure. Un espace calme où l'on vient autant pour la coupe que pour la pause." },
    ],
    quote: "« Une bonne coupe, c'est une demi-heure de calme et trois semaines de confiance. »",
    quoteBy: "L'équipe Pause",
  },
  lookbook: {
    eyebrow: "Lookbook",
    title: "Le travail",
    intro: "Un aperçu des coupes et des barbes réalisées au salon. Galerie temporaire, photos à venir.",
    cta: "Envie du même style ?",
    shots: [
      { alt: "Dégradé et barbe taillée", label: "Dégradé classique" },
      { alt: "Taille de barbe à la tondeuse", label: "Barbe sculptée" },
      { alt: "Le salon", label: "Le salon" },
      { alt: "Contours de barbe", label: "Contours au rasoir" },
      { alt: "Coupe texturée", label: "Coupe texturée" },
      { alt: "Postes de travail du salon", label: "Les fauteuils" },
    ],
  },
  book: {
    eyebrow: "Prendre rendez-vous",
    title: "Réserver",
    intro:
      "Choisissez un service, un barbier et un moment. La réservation en ligne arrive bientôt. D'ici là, appelez-nous ou passez au salon.",
    steps: { service: "Service", barber: "Barbier", date: "Date", time: "Heure" },
    barbers: ["Peu importe", "Barbier 1", "Barbier 2", "Barbier 3"],
    days: ["mar. 15", "mer. 16", "jeu. 17", "ven. 18", "sam. 19"],
    times: ["10 h", "11 h", "13 h 30", "15 h", "16 h 30", "18 h"],
    confirm: "Confirmer",
    demo: "Démo : la réservation en ligne sera bientôt disponible. Aucune demande n'a été envoyée.",
  },
  contact: {
    eyebrow: "Nous contacter",
    title: "Contact",
    address: "Adresse",
    phoneEmail: "Téléphone & courriel",
    hours: "Heures d'ouverture",
    walkIn: "Sans rendez-vous selon les disponibilités.",
    map: "Carte à venir",
    closed: "Fermé",
    days: ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"],
  },
  footer: {
    tagline: "Prenez une pause. On s'occupe du reste.",
    find: "Nous trouver",
    explore: "Explorer",
    demo: "Site de démonstration.",
  },
  cta: { title: "Prêt pour une pause ?", button: "Réserver" },
};

type Dict = typeof fr;

const en: Dict = {
  nav: {
    menu: "Menu",
    book: "Book",
    close: "Close",
    home: "Home",
    links: [
      { href: "/services", label: "Services" },
      { href: "/notre-art", label: "Our craft" },
      { href: "/reserver", label: "Book" },
      { href: "/lookbook", label: "Lookbook" },
      { href: "/contact", label: "Contact" },
    ],
  },
  home: {
    heroAlt: "Inside the Pause Barbier shop",
    title: "Pause Barbier, barbershop in Montréal",
    tagline: "Barbershop · Montréal",
  },
  menu: {
    book: "Book",
    services: "Services",
    craft: "Our craft",
    lookbook: "Lookbook",
    contact: "Contact",
  },
  services: {
    eyebrow: "Services & prices",
    title: "Services",
    intro: "Every service starts with a conversation: we listen and advise you before we begin.",
    taxes: "Prices are a guide, taxes extra.",
    groups: [
      {
        category: "Cuts",
        items: [
          { name: "Classic cut", detail: "Scissors or clippers, wash and style", time: "45 min", price: 40 },
          { name: "Fade", detail: "Precise blend, razor-sharp lines", time: "45 min", price: 45 },
          { name: "Kids' cut", detail: "Ages 12 and under", time: "30 min", price: 28 },
          { name: "Head shave", detail: "Hot towel and straight razor", time: "40 min", price: 38 },
        ],
      },
      {
        category: "Beard",
        items: [
          { name: "Beard trim", detail: "Shaping and line-up", time: "30 min", price: 25 },
          { name: "Traditional shave", detail: "Hot towels, lather, straight razor", time: "45 min", price: 42 },
          { name: "Sculpted beard", detail: "Design, razor lines, finishing oil", time: "40 min", price: 32 },
        ],
      },
      {
        category: "Combos & care",
        items: [
          { name: "Cut + beard", detail: "The full service", time: "75 min", price: 65 },
          { name: "The Pause", detail: "Cut, beard, facial and scalp massage", time: "90 min", price: 85 },
          { name: "Facial", detail: "Cleanse, exfoliation, mask", time: "25 min", price: 30 },
        ],
      },
    ],
  },
  art: {
    eyebrow: "Our craft",
    title: "The craft",
    imageAlt: "A barber trimming a client's beard",
    kicker: "The shop",
    heading: "A neighbourhood barber,",
    headingEm: "in Montréal.",
    paragraphs: [
      "Pause Barbier gives every client a moment for themselves, in a comfortable chair, with a team that knows its trade.",
      "About text coming soon: the story of the shop and its team.",
    ],
    values: [
      { n: "01", title: "The hand", text: "Scissors, clippers and straight razor, using the classic techniques of the trade." },
      { n: "02", title: "The time", text: "Every appointment leaves time to talk before we start, and time to get the finish right." },
      { n: "03", title: "The place", text: "Black marble, white light and greenery. A calm space you visit as much for the break as for the cut." },
    ],
    quote: "“A good haircut is half an hour of calm and three weeks of confidence.”",
    quoteBy: "The Pause team",
  },
  lookbook: {
    eyebrow: "Lookbook",
    title: "The work",
    intro: "A look at the cuts and beards done in the shop. Temporary gallery, more photos coming soon.",
    cta: "Want the same look?",
    shots: [
      { alt: "Fade with trimmed beard", label: "Classic fade" },
      { alt: "Beard trim with clippers", label: "Sculpted beard" },
      { alt: "The shop", label: "The shop" },
      { alt: "Beard line-up", label: "Razor line-up" },
      { alt: "Textured cut", label: "Textured cut" },
      { alt: "The shop's stations", label: "The chairs" },
    ],
  },
  book: {
    eyebrow: "Make an appointment",
    title: "Book",
    intro: "Pick a service, a barber and a time. Online booking is coming soon. Until then, call us or drop by the shop.",
    steps: { service: "Service", barber: "Barber", date: "Date", time: "Time" },
    barbers: ["Any barber", "Barber 1", "Barber 2", "Barber 3"],
    days: ["Tue 15", "Wed 16", "Thu 17", "Fri 18", "Sat 19"],
    times: ["10:00 AM", "11:00 AM", "1:30 PM", "3:00 PM", "4:30 PM", "6:00 PM"],
    confirm: "Confirm",
    demo: "Demo: online booking will be available soon. No request was sent.",
  },
  contact: {
    eyebrow: "Get in touch",
    title: "Contact",
    address: "Address",
    phoneEmail: "Phone & email",
    hours: "Opening hours",
    walkIn: "Walk-ins welcome when chairs are free.",
    map: "Map coming soon",
    closed: "Closed",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  },
  footer: {
    tagline: "Take a break. We'll handle the rest.",
    find: "Find us",
    explore: "Explore",
    demo: "Demo site.",
  },
  cta: { title: "Ready for a break?", button: "Book" },
};

const dicts = { fr, en };

// Client-only preference: the server always renders French, then the stored choice applies after hydration.
const listeners = new Set<() => void>();
function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
const readLang = (): Lang => (localStorage.getItem("lang") === "en" ? "en" : "fr");

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: Dict } | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, readLang, () => "fr" as Lang);
  const setLang = (l: Lang) => {
    localStorage.setItem("lang", l);
    listeners.forEach((cb) => cb());
  };
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return <LangContext value={{ lang, setLang, t: dicts[lang] }}>{children}</LangContext>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}
