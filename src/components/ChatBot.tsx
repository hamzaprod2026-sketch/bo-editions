import { useState } from "react";
import { MessageCircle, X, Blinds, Cog, Lamp, FileText } from "lucide-react";

type Msg = { from: "bot" | "user"; text: string };

// Scripted replies only — never invents information.
const REPLIES: Record<string, string> = {
  Stores:
    "BO Editions propose des stores pour filtrer la lumière et habiller vos fenêtres. Pour vos besoins précis, laissez-nous vos coordonnées via le formulaire de devis.",
  Motorisation:
    "BO Editions commercialise des moteurs de volets roulants. Décrivez votre projet dans le formulaire et l'équipe reviendra vers vous.",
  Luminaires:
    "BO Editions propose des luminaires pour éclairer vos espaces. Pour connaître la sélection disponible, contactez-nous via le formulaire.",
  "Demander un devis":
    "Parfait ! Je vous emmène vers le formulaire de contact : quelques informations suffisent.",
};

const CHOICES = [
  { label: "Stores", icon: Blinds },
  { label: "Motorisation", icon: Cog },
  { label: "Luminaires", icon: Lamp },
  { label: "Demander un devis", icon: FileText },
];

export function ChatBot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Bonjour 👋 Comment pouvons-nous vous aider dans votre projet ?" },
  ]);

  const pick = (label: string) => {
    setMsgs((m) => [...m, { from: "user", text: label }, { from: "bot", text: REPLIES[label] ?? "" }]);
    if (label === "Demander un devis") {
      setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 600);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="animate-rise w-[min(22rem,calc(100vw-2.5rem))] overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
          <div className="flex items-center justify-between bg-anthracite px-5 py-4 text-ivory">
            <div className="flex items-center gap-3">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-accent font-display text-xs font-bold text-accent-foreground">BO</span>
              <div>
                <p className="text-sm font-semibold">BO Editions</p>
                <p className="text-xs opacity-60">Assistant</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Fermer" className="opacity-70 hover:opacity-100">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="max-h-80 space-y-3 overflow-y-auto p-4">
            {msgs.map((m, i) => (
              <p
                key={i}
                className={
                  m.from === "bot"
                    ? "max-w-[85%] rounded-2xl rounded-tl-sm bg-muted px-4 py-2.5 text-sm"
                    : "ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground"
                }
              >
                {m.text}
              </p>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 border-t border-border p-3">
            {CHOICES.map(({ label, icon: Icon }) => (
              <button
                key={label}
                onClick={() => pick(label)}
                className="flex items-center gap-2 rounded-xl border border-border px-3 py-2 text-left text-xs font-medium transition hover:border-accent hover:bg-secondary"
              >
                <Icon className="h-4 w-4 shrink-0 text-accent" />
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Ouvrir l'assistant"
        className="grid h-14 w-14 place-items-center rounded-full bg-anthracite text-ivory shadow-soft ring-4 ring-accent/30 transition hover:scale-105"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
