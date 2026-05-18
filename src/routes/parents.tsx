import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import mascot from "@/assets/mascot.png";

export const Route = createFileRoute("/parents")({
  head: () => ({
    meta: [
      { title: "For Parents — SkillSprout" },
      {
        name: "description",
        content:
          "Why practical skills matter alongside academics — a note for parents from a kid who grew up afraid to try.",
      },
    ],
  }),
  component: ParentsPage,
});

function ParentsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 mx-auto max-w-3xl w-full px-4 sm:px-6 py-10 sm:py-16">
        <img src={mascot} alt="" width={88} height={88} className="h-20 w-20" loading="lazy" />
        <h1 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-balance">
          A short letter to the parents we love.
        </h1>

        <div className="mt-8 space-y-6 text-lg leading-relaxed text-pretty">
          <p>
            We know you want the best for your child. Grades have always felt like the safest path —
            measurable, comparable, the thing your parents used too. That's not wrong.
          </p>
          <p>
            But a high grade tells you your child can remember facts. It can't tell you if they're
            <strong> kind</strong>, <strong>brave</strong>, <strong>curious</strong>, or able to{" "}
            <strong>try something new and fail in front of someone</strong>. Those are the muscles
            modern life actually uses.
          </p>
          <p>
            When children are taught that worth = marks, something quiet happens. They stop trying
            anything they might be bad at. They don't pick up the guitar. They don't enter the
            competition. They don't cook a meal. They become careful — and careful is the opposite
            of growing.
          </p>
          <p>
            SkillSprout isn't anti-school. It's <em>and</em>, not <em>or</em>. 30 minutes a week of
            cooking, or guitar, or storytelling builds the part of your child that grades can't see.
            We promise the academics will still be there.
          </p>

          <div className="rounded-3xl bg-card border-2 border-border p-6 shadow-pop-sm">
            <h2 className="font-display text-2xl font-bold">How it works</h2>
            <ul className="mt-3 space-y-2 text-base">
              <li>• Free, no accounts, no ads, no data collection.</li>
              <li>• Bite-sized lessons (~30 min). Each ends with a small real-world challenge.</li>
              <li>• No leaderboards. No comparing. No "fail" screens.</li>
              <li>• Designed for kids 8–14, especially in South Asia where this conversation is needed most.</li>
            </ul>
          </div>

          <p className="text-muted-foreground">
            From the founder: I grew up afraid to try anything outside academics. I'm building this
            because I wish someone had told my parents — gently — that the kid in front of them was
            more than a transcript. — Built with love.
          </p>
        </div>

        <div className="mt-10">
          <Link
            to="/skills"
            className="inline-flex items-center gap-2 rounded-full bg-coral text-coral-foreground px-6 py-3.5 font-bold shadow-pop hover:translate-y-[2px] hover:shadow-pop-sm transition-all"
          >
            Explore the skills with your child →
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
