import { LogoStepper } from "@/components/ui/logo-stepper";
import EmberField from "@/components/ui/ember-field";
import { skillGroups } from "@/data/skills";
import {
  Code,
  Container,
  Database,
  DatabaseBackup,
  FileCode,
  Globe,
  KeyRound,
  Layers,
  Palette,
  Server,
  ShieldCheck,
  Zap,
} from "lucide-react";

/**
 * Skills — constantly-moving LogoStepper strip.
 *
 * - Atmospheric ember background preserved (warm orange bleed, never flat black).
 * - 12 real tech items exercised across prod repos, auto-stepped via LogoStepper.
 * - Static chips row below guarantees density even when stepper is mid-animation.
 */
const skillLogos = [
  { icon: <Code size={28} className="text-accent" aria-hidden="true" />, label: "TypeScript" },
  { icon: <Globe size={28} className="text-accent" aria-hidden="true" />, label: "Next.js" },
  { icon: <FileCode size={28} className="text-accent" aria-hidden="true" />, label: "Python" },
  { icon: <Database size={28} className="text-accent" aria-hidden="true" />, label: "PostgreSQL" },
  { icon: <Zap size={28} className="text-accent" aria-hidden="true" />, label: "Redis" },
  { icon: <Container size={28} className="text-accent" aria-hidden="true" />, label: "Docker" },
  { icon: <KeyRound size={28} className="text-accent" aria-hidden="true" />, label: "SCIM 2.0" },
  { icon: <ShieldCheck size={28} className="text-accent" aria-hidden="true" />, label: "HMAC / AES-GCM" },
  { icon: <Layers size={28} className="text-accent" aria-hidden="true" />, label: "BullMQ" },
  { icon: <Server size={28} className="text-accent" aria-hidden="true" />, label: "FastAPI" },
  { icon: <DatabaseBackup size={28} className="text-accent" aria-hidden="true" />, label: "Supabase" },
  { icon: <Palette size={28} className="text-accent" aria-hidden="true" />, label: "Tailwind" },
];

export default function Skills() {
  const allItems = skillGroups.flatMap((g) => g.items);

  return (
    <section
      id="skills"
      className="relative scroll-mt-20 overflow-hidden py-20 sm:py-24"
      aria-labelledby="skills-heading"
    >
      {/* ── Shared ember field — same system as Projects/About/GitHub ── */}
      <EmberField />

      <div className="wrap relative z-10">
        <div>
          <p className="eyebrow">Core capabilities</p>
          <h2
            id="skills-heading"
            className="h-display mt-3 text-3xl sm:text-4xl md:text-5xl"
          >
            Stack
          </h2>
          <p className="mt-3 text-sm text-muted">
            Technologies exercised across prod repos — auto-stepping showcase.
          </p>
        </div>

        <div className="mt-10">
          <LogoStepper
            logos={skillLogos}
            visibleCount={5}
            animationDelay={1.0}
            animationDuration={0.6}
            direction="loop"
          />
        </div>

        <div className="flex flex-wrap gap-2 mt-6">
          {allItems.map((item) => (
            <span key={item} className="chip">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
