import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, MapPin, Phone, Sun, Shield, Cpu, Lightbulb, Home, Building2, Menu, X } from "lucide-react";
import hero from "@/assets/hero.jpg";
import stores from "@/assets/stores.jpg";
import motorisation from "@/assets/motorisation.jpg";
import luminaires from "@/assets/luminaires.jpg";
import { ChatBot } from "@/components/ChatBot";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BO Editions — Stores, motorisation et luminaires à Casablanca" },
      { name: "description", content: "Maîtrisez la lumière, sublimez vos espaces : stores, moteurs de volets roulants et luminaires à Maârif, Casablanca." },
      { property: "og:title", content: "BO Editions — Maîtrisez la lumière. Sublimez vos espaces." },
      { property: "og:description", content: "Stores, motorisation de volets roulants et luminaires à Casablanca." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const btnPrimary = "inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition hover:brightness-105 hover:-translate-y-0.5";
const btnGhost = "inline-flex items-center justify-center gap-2 rounded-full border border-ivory/40 px-6 py-3.5 text-sm font-semibold text-ivory backdrop-blur transition hover:bg-ivory/10";
const eyebrow = "text-xs font-semibold uppercase tracking-[0.25em] text-accent";

function Header() {
  const [open, setOpen] = useState(false);
  const links = [["Solutions", "#solutions"], ["À propos", "#apropos"], ["Contact", "#contact"]];
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-full border border-ivory/15 bg-anthracite/70 px-5 py-3 text-ivory backdrop-blur-md sm:mx-4 lg:mx-auto">
        <a href="#" className="font-display text-lg font-bold">BO<span className="text-accent">·</span>Editions</a>
        <nav className="hidden items-center gap-8 text-sm md:flex">
          {links.map(([l, h]) => <a key={h} href={h} className="opacity-80 hover:opacity-100">{l}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#contact" className="rounded-full bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground sm:text-sm">Demander un devis</a>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && (
        <nav className="mx-4 mt-2 flex flex-col rounded-3xl bg-anthracite/95 p-4 text-ivory md:hidden">
          {links.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="px-3 py-3">{l}</a>)}
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-anthracite text-ivory">
      <img src={hero} alt="Intérieur contemporain baigné de lumière filtrée par des stores" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover opacity-80" />
      <div className="absolute inset-0 bg-gradient-to-t from-anthracite via-anthracite/40 to-transparent" />
      <div className="animate-sweep pointer-events-none absolute inset-0 bg-glow" />
      <div className="relative mx-auto w-full max-w-6xl px-5 pb-20 pt-36 md:pb-28">
        <p className={`${eyebrow} animate-rise`}>Casablanca · Maârif</p>
        <h1 className="animate-rise mt-5 max-w-4xl font-display text-5xl font-semibold leading-[0.95] sm:text-6xl md:text-8xl" style={{ animationDelay: ".1s" }}>
          Maîtrisez la lumière. <span className="text-accent">Sublimez</span> vos espaces.
        </h1>
        <p className="animate-rise mt-6 max-w-xl text-lg opacity-85" style={{ animationDelay: ".2s" }}>
          Stores, motorisation de volets roulants et luminaires à Casablanca.
        </p>
        <div className="animate-rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: ".3s" }}>
          <a href="#contact" className={btnPrimary}>Demander un devis <ArrowRight className="h-4 w-4" /></a>
          <a href="#solutions" className={btnGhost}>Découvrir nos solutions</a>
        </div>
        <p className="mt-14 text-xs uppercase tracking-[0.3em] opacity-60">Stores • Motorisation • Luminaires</p>
      </div>
    </section>
  );
}

const solutions = [
  { n: "01", t: "Stores", d: "Filtrer, tamiser ou occulter la lumière naturelle pour un confort au quotidien.", img: stores },
  { n: "02", t: "Motorisation de volets roulants", d: "Des moteurs pour piloter vos volets roulants simplement.", img: motorisation },
  { n: "03", t: "Luminaires", d: "Des luminaires pour prolonger l'ambiance une fois le soleil couché.", img: luminaires },
];

function Solutions() {
  return (
    <section id="solutions" className="mx-auto max-w-6xl px-5 py-24 md:py-32">
      <p className={eyebrow}>Nos solutions</p>
      <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold md:text-6xl">Trois univers, une même idée : la lumière.</h2>
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {solutions.map((s) => (
          <a href="#contact" key={s.t} className="group relative overflow-hidden rounded-3xl bg-anthracite text-ivory shadow-soft">
            <img src={s.img} alt={s.t} loading="lazy" width={896} height={1152} className="aspect-[4/5] w-full object-cover opacity-85 transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-anthracite via-anthracite/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <span className="text-xs text-accent">{s.n}</span>
              <h3 className="mt-2 font-display text-2xl font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm opacity-80">{s.d}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-accent">Demander un devis <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

const steps = [
  { t: "Filtrer", d: "Adoucir la lumière naturelle.", i: Sun },
  { t: "Protéger", d: "Préserver l'intimité et le confort.", i: Shield },
  { t: "Automatiser", d: "Piloter ses volets sans effort.", i: Cpu },
  { t: "Éclairer", d: "Créer l'ambiance à la nuit tombée.", i: Lightbulb },
];

function Concept() {
  return (
    <section className="relative overflow-hidden bg-anthracite py-24 text-ivory md:py-32">
      <div className="absolute inset-0 bg-stripes opacity-60" />
      <div className="absolute inset-0 bg-glow" />
      <div className="relative mx-auto max-w-6xl px-5">
        <p className={eyebrow}>Maîtrisez la lumière</p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl font-semibold md:text-6xl">Du premier rayon au dernier éclat.</h2>
        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-ivory/10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ t, d, i: Icon }, k) => (
            <div key={t} className="bg-anthracite/80 p-8 backdrop-blur">
              <div className="flex items-center justify-between">
                <Icon className="h-7 w-7 text-accent" />
                <span className="text-xs opacity-40">0{k + 1}</span>
              </div>
              <h3 className="mt-10 font-display text-2xl font-semibold">{t} {k < 3 && <span className="text-accent">→</span>}</h3>
              <p className="mt-2 text-sm opacity-70">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Spaces() {
  const items = [
    { t: "Habitat", d: "Salon, chambres, terrasses : apportez douceur et confort à chaque pièce.", i: Home },
    { t: "Espaces professionnels", d: "Bureaux, commerces, lieux d'accueil : une lumière maîtrisée pour travailler et recevoir.", i: Building2 },
  ];
  return (
    <section className="mx-auto max-w-6xl px-5 py-24 md:py-32">
      <p className={eyebrow}>Pour vos espaces</p>
      <h2 className="mt-4 font-display text-4xl font-semibold md:text-6xl">Chez vous comme au travail.</h2>
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {items.map(({ t, d, i: Icon }) => (
          <div key={t} className="relative overflow-hidden rounded-3xl border border-border bg-card p-10">
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-accent/20 blur-3xl" />
            <Icon className="relative h-8 w-8 text-accent" />
            <h3 className="relative mt-8 font-display text-3xl font-semibold">{t}</h3>
            <p className="relative mt-3 max-w-md text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="apropos" className="bg-secondary">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-24 md:grid-cols-[1fr_1.3fr] md:py-32">
        <div>
          <p className={eyebrow}>BO Editions</p>
          <h2 className="mt-4 font-display text-4xl font-semibold md:text-5xl">Un spécialiste de la lumière à Casablanca.</h2>
        </div>
        <div className="space-y-5 text-lg text-muted-foreground">
          <p>BO Editions commercialise des stores, des moteurs de volets roulants et des luminaires depuis le quartier Maârif, à Casablanca.</p>
          <p>Notre approche : réunir en un seul lieu les solutions qui permettent de filtrer, de piloter et de créer la lumière de vos espaces.</p>
          <p className="flex items-center gap-2 text-base text-foreground"><MapPin className="h-5 w-5 text-accent" /> Maârif, Casablanca, Maroc</p>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-anthracite text-ivory">
      <img src={hero} alt="" loading="lazy" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-glow" />
      <div className="relative mx-auto max-w-4xl px-5 py-28 text-center md:py-36">
        <h2 className="font-display text-4xl font-semibold md:text-6xl">Un projet de store, motorisation ou éclairage ?</h2>
        <p className="mt-5 text-lg opacity-80">Parlez-nous de votre besoin.</p>
        <a href="#contact" className={`${btnPrimary} mt-10`}>Demander un devis <ArrowRight className="h-4 w-4" /></a>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); };
  const field = "w-full rounded-2xl border border-input bg-card px-4 py-3.5 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-ring/30";
  return (
    <section id="contact" className="mx-auto grid max-w-6xl gap-12 px-5 py-24 md:grid-cols-2 md:py-32">
      <div>
        <p className={eyebrow}>Contact</p>
        <h2 className="mt-4 font-display text-4xl font-semibold md:text-5xl">Demandez votre devis.</h2>
        <p className="mt-4 text-muted-foreground">Quelques informations suffisent, nous revenons vers vous.</p>
        <div className="mt-10 space-y-5">
          <p className="flex items-center gap-3"><MapPin className="h-5 w-5 text-accent" /> Maârif, Casablanca, Maroc</p>
          <p className="flex items-center gap-3"><Phone className="h-5 w-5 text-accent" /> <span className="text-muted-foreground">Téléphone : à confirmer</span></p>
        </div>
      </div>
      {sent ? (
        <div className="flex flex-col justify-center rounded-3xl border border-border bg-card p-10 shadow-soft">
          <Sun className="h-8 w-8 text-accent" />
          <h3 className="mt-6 font-display text-2xl font-semibold">Merci !</h3>
          <p className="mt-2 text-muted-foreground">Votre demande a bien été prise en compte.</p>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4 rounded-3xl border border-border bg-card p-6 shadow-soft md:p-8">
          <input required placeholder="Nom" className={field} />
          <input required type="tel" placeholder="Téléphone" className={field} />
          <select required defaultValue="" className={field}>
            <option value="" disabled>Votre projet</option>
            <option>Stores</option><option>Motorisation de volets roulants</option><option>Luminaires</option><option>Autre</option>
          </select>
          <textarea rows={4} placeholder="Votre message (facultatif)" className={field} />
          <button className={`${btnPrimary} w-full`}>Envoyer ma demande <ArrowRight className="h-4 w-4" /></button>
        </form>
      )}
    </section>
  );
}

function Index() {
  return (
    <main className="font-sans">
      <Header />
      <Hero />
      <Solutions />
      <Concept />
      <Spaces />
      <About />
      <FinalCta />
      <Contact />
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-10 text-sm text-muted-foreground md:flex-row md:justify-between">
          <span className="font-display font-bold text-foreground">BO<span className="text-accent">·</span>Editions</span>
          <span>Stores · Motorisation · Luminaires — Maârif, Casablanca</span>
          <span>© {new Date().getFullYear()} BO Editions</span>
        </div>
      </footer>
      <ChatBot />
    </main>
  );
}
