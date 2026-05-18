import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, HeartHandshake, Wrench } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { skills } from "@/content/skills";
import heroImg from "@/assets/hero.jpg";
import mascot from "@/assets/mascot.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SkillSprout — Real skills for curious kids" },
      {
        name: "description",
        content:
          "Cooking, guitar, storytelling and more — playful, bite-sized skills for kids 8–14. No grades. Just doing.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-10 sm:pt-16 pb-16">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-leaf/15 text-leaf-foreground px-3 py-1.5 text-sm font-bold">
                <Sparkles className="h-4 w-4" /> No grades. No tests. Just doing.
              </span>
              <h1 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] text-balance">
                Kids deserve more than{" "}
                <span className="text-coral">a report card.</span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-xl text-pretty">
                SkillSprout teaches real skills — cooking, guitar, storytelling and more — in
                10-hour bites. Built for curious kids in India, Nepal and anywhere that loves them.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/skills"
                  className="inline-flex items-center gap-2 rounded-full bg-coral text-coral-foreground px-6 py-3.5 text-base font-bold shadow-pop hover:translate-y-[2px] hover:shadow-pop-sm transition-all"
                >
                  Pick a skill <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  to="/parents"
                  className="inline-flex items-center gap-2 rounded-full bg-card border-2 border-border px-6 py-3.5 text-base font-bold hover:bg-secondary transition-colors"
                >
                  For parents
                </Link>
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-2"><span className="text-base">🎁</span> Free forever</span>
                <span className="flex items-center gap-2"><span className="text-base">🚫</span> No signup</span>
                <span className="flex items-center gap-2"><span className="text-base">📱</span> Works on any phone</span>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-6 bg-sun/30 rounded-[3rem] -rotate-2" aria-hidden />
              <img
                src={heroImg}
                alt="Kids learning together — cooking, guitar and storytelling"
                width={1536}
                height={1024}
                className="relative rounded-[2.5rem] shadow-pop border-4 border-card"
              />
            </div>
          </div>
        </section>

        {/* Featured skills */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-16">
          <div className="flex items-end justify-between mb-6">
            <h2 className="font-display text-3xl sm:text-4xl font-bold">Start with one.</h2>
            <Link to="/skills" className="text-sm font-bold text-coral hover:underline">
              See all skills →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {skills.map((s) => (
              <Link
                key={s.id}
                to="/skills/$skillId"
                params={{ skillId: s.id }}
                className="group block rounded-3xl overflow-hidden bg-card border-2 border-border shadow-pop-sm hover:shadow-pop hover:-translate-y-1 transition-all"
              >
                <div className={`relative h-48 bg-${s.color}/20 overflow-hidden`}>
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
                    <h3 className="font-display text-xl font-bold">{s.name}</h3>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{s.tagline}</p>
                  <p className="mt-3 text-xs font-bold text-coral">{s.lessons.length} lessons →</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Why */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-20">
          <div className="rounded-[2.5rem] bg-card border-2 border-border p-8 sm:p-12 shadow-pop-sm">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Wrench, color: "leaf", title: "Skills you can use today", text: "Cook one egg. Play two chords. Tell a story that lands. Tiny wins, real life." },
                { icon: HeartHandshake, color: "sky", title: "Built for our families", text: "Made for kids in South Asia, where grades have ruled for too long. We're not against school — we're for everything else too." },
                { icon: Sparkles, color: "coral", title: "Brave > Perfect", text: "Every lesson ends with a 'do it' challenge. Mistakes are the lesson. There's no F." },
              ].map(({ icon: Icon, color, title, text }) => (
                <div key={title}>
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-${color}/20 text-${color}-foreground`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold">{title}</h3>
                  <p className="mt-2 text-muted-foreground">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mascot CTA */}
        <section className="mx-auto max-w-4xl px-4 sm:px-6 pb-24 text-center">
          <img src={mascot} alt="" width={120} height={120} className="mx-auto h-28 w-28" loading="lazy" />
          <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-balance">
            Pick one skill. Spend 30 minutes. See how it feels to <em>do</em>.
          </h2>
          <Link
            to="/skills"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-leaf text-leaf-foreground px-6 py-3.5 text-base font-bold shadow-pop hover:translate-y-[2px] hover:shadow-pop-sm transition-all"
          >
            Browse skills <ArrowRight className="h-5 w-5" />
          </Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
