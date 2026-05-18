import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { skills, comingSoonSkills } from "@/content/skills";
import { useProgress } from "@/hooks/use-progress";
import { Lock } from "lucide-react";

export const Route = createFileRoute("/skills/")({
  head: () => ({
    meta: [
      { title: "All skills — SkillSprout" },
      { name: "description", content: "Browse all microskills on SkillSprout. Pick one and start in 30 seconds." },
    ],
  }),
  component: SkillsPage,
});

function SkillsPage() {
  const { skillProgress } = useProgress();
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 mx-auto max-w-6xl w-full px-4 sm:px-6 py-10 sm:py-14">
        <h1 className="font-display text-4xl sm:text-5xl font-bold">All skills</h1>
        <p className="mt-3 text-lg text-muted-foreground max-w-2xl">
          Three live. More on the way. Pick whatever sparks something — there's no wrong start.
        </p>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((s) => {
            const p = skillProgress(s.id, s.lessons.length);
            return (
              <Link
                key={s.id}
                to="/skills/$skillId"
                params={{ skillId: s.id }}
                className="group block rounded-3xl overflow-hidden bg-card border-2 border-border shadow-pop-sm hover:shadow-pop hover:-translate-y-1 transition-all"
              >
                <div className={`relative h-44 bg-${s.color}/20 overflow-hidden`}>
                  <img
                    src={s.image}
                    alt={s.name}
                    width={1024}
                    height={1024}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{s.emoji}</span>
                    <h2 className="font-display text-xl font-bold">{s.name}</h2>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{s.tagline}</p>
                  <div className="mt-4">
                    <div className="h-2 rounded-full bg-secondary overflow-hidden">
                      <div
                        className={`h-full bg-${s.color}`}
                        style={{ width: `${p.percent}%` }}
                      />
                    </div>
                    <p className="mt-2 text-xs font-bold text-muted-foreground">
                      {p.done}/{p.total} lessons {p.percent > 0 ? `· ${p.percent}%` : ""}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}

          {comingSoonSkills.map((s) => (
            <div
              key={s.name}
              className="rounded-3xl bg-card/60 border-2 border-dashed border-border p-6 flex flex-col items-center justify-center text-center min-h-[260px]"
            >
              <span className="text-4xl">{s.emoji}</span>
              <h3 className="mt-3 font-display text-lg font-bold">{s.name}</h3>
              <p className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-muted-foreground">
                <Lock className="h-3 w-3" /> Coming soon
              </p>
            </div>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
