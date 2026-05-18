import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getSkill } from "@/content/skills";
import { useProgress } from "@/hooks/use-progress";
import { ArrowLeft, CheckCircle2, Circle, Clock } from "lucide-react";

export const Route = createFileRoute("/skills/$skillId")({
  loader: ({ params }) => {
    const skill = getSkill(params.skillId);
    if (!skill) throw notFound();
    return { skill };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.skill.name} — SkillSprout` },
          { name: "description", content: loaderData.skill.description },
          { property: "og:title", content: `${loaderData.skill.name} — SkillSprout` },
          { property: "og:description", content: loaderData.skill.description },
        ]
      : [],
  }),
  component: SkillPage,
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="font-display text-3xl font-bold">Skill not found</h1>
        <Link to="/skills" className="mt-4 inline-block text-coral font-bold">
          ← All skills
        </Link>
      </div>
    </div>
  ),
});

function SkillPage() {
  const { skill } = Route.useLoaderData();
  const { isLessonComplete, skillProgress } = useProgress();
  const p = skillProgress(skill.id, skill.lessons.length);
  const nextLesson = skill.lessons.find((l: typeof skill.lessons[number]) => !isLessonComplete(skill.id, l.id)) ?? skill.lessons[0];

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 mx-auto max-w-4xl w-full px-4 sm:px-6 py-8">
        <Link to="/skills" className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> All skills
        </Link>

        <div className={`mt-6 rounded-[2.5rem] overflow-hidden bg-card border-2 border-border shadow-pop-sm`}>
          <div className={`relative h-56 sm:h-72 bg-${skill.color}/20`}>
            <img
              src={skill.image}
              alt={skill.name}
              width={1024}
              height={1024}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="text-4xl">{skill.emoji}</span>
              <h1 className="font-display text-3xl sm:text-4xl font-bold">{skill.name}</h1>
            </div>
            <p className="mt-3 text-lg text-muted-foreground">{skill.description}</p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div className="flex-1 min-w-[200px]">
                <div className="h-3 rounded-full bg-secondary overflow-hidden">
                  <div className={`h-full bg-${skill.color}`} style={{ width: `${p.percent}%` }} />
                </div>
                <p className="mt-2 text-sm font-bold text-muted-foreground">
                  {p.done}/{p.total} lessons complete
                </p>
              </div>
              <Link
                to="/learn/$skillId/$lessonId"
                params={{ skillId: skill.id, lessonId: nextLesson.id }}
                className="inline-flex items-center gap-2 rounded-full bg-coral text-coral-foreground px-6 py-3 font-bold shadow-pop hover:translate-y-[2px] hover:shadow-pop-sm transition-all"
              >
                {p.done === 0 ? "Start" : p.done === p.total ? "Review" : "Continue"}
              </Link>
            </div>
          </div>
        </div>

        <h2 className="mt-10 font-display text-2xl font-bold">Lessons</h2>
        <ol className="mt-4 space-y-3">
          {skill.lessons.map((lesson: typeof skill.lessons[number], idx: number) => {
            const done = isLessonComplete(skill.id, lesson.id);
            return (
              <li key={lesson.id}>
                <Link
                  to="/learn/$skillId/$lessonId"
                  params={{ skillId: skill.id, lessonId: lesson.id }}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-card border-2 border-border hover:border-coral transition-colors group"
                >
                  <div className="flex-shrink-0">
                    {done ? (
                      <CheckCircle2 className={`h-8 w-8 text-${skill.color}`} />
                    ) : (
                      <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center font-bold text-sm">
                        {idx + 1}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-lg font-bold flex items-center gap-2">
                      <span>{lesson.emoji}</span> {lesson.title}
                    </h3>
                    <p className="text-xs text-muted-foreground inline-flex items-center gap-1 mt-0.5">
                      <Clock className="h-3 w-3" /> ~{lesson.minutes} min · {lesson.steps.length} steps
                    </p>
                  </div>
                  {!done && <Circle className="h-5 w-5 text-muted-foreground/40 group-hover:text-coral transition-colors" />}
                </Link>
              </li>
            );
          })}
        </ol>
      </main>
      <SiteFooter />
    </div>
  );
}
