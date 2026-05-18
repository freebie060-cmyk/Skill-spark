import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { getLesson } from "@/content/skills";
import { useProgress } from "@/hooks/use-progress";
import { ArrowLeft, ArrowRight, Check, PartyPopper, Sparkles } from "lucide-react";
import mascot from "@/assets/mascot.png";

export const Route = createFileRoute("/learn/$skillId/$lessonId")({
  loader: ({ params }) => {
    const data = getLesson(params.skillId, params.lessonId);
    if (!data) throw notFound();
    return data;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.lesson.title} — ${loaderData.skill.name}` },
          { name: "description", content: `${loaderData.skill.name}: ${loaderData.lesson.title}` },
        ]
      : [],
  }),
  component: LessonPage,
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="font-display text-3xl font-bold">Lesson not found</h1>
        <Link to="/skills" className="mt-4 inline-block text-coral font-bold">← All skills</Link>
      </div>
    </div>
  ),
});

function LessonPage() {
  const { skill, lesson, index } = Route.useLoaderData();
  const { completeLesson, saveNote, getNote } = useProgress();
  const navigate = useNavigate();
  const [stepIdx, setStepIdx] = useState(0);
  const [quizPicked, setQuizPicked] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const nextLesson = skill.lessons[index + 1];

  const totalSteps = lesson.steps.length;
  const step = lesson.steps[stepIdx];
  const progress = ((stepIdx + (finished ? 1 : 0)) / totalSteps) * 100;

  function advance() {
    setQuizPicked(null);
    if (stepIdx < totalSteps - 1) {
      setStepIdx(stepIdx + 1);
    } else {
      setFinished(true);
      completeLesson(skill.id, lesson.id);
      confetti({
        particleCount: 140,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#F8C13B", "#7BC36A", "#7DB6E8", "#E78A6A"],
      });
    }
  }

  function back() {
    setQuizPicked(null);
    if (stepIdx > 0) setStepIdx(stepIdx - 1);
  }

  if (finished) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-10">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full text-center rounded-[2.5rem] bg-card border-2 border-border shadow-pop p-8 sm:p-10"
        >
          <motion.img
            src={mascot}
            alt=""
            width={120}
            height={120}
            className="mx-auto h-28 w-28"
            initial={{ y: -10 }}
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 1.4 }}
          />
          <PartyPopper className="mx-auto mt-2 h-6 w-6 text-coral" />
          <h1 className="mt-2 font-display text-3xl font-bold">You did it!</h1>
          <p className="mt-2 text-muted-foreground">
            {lesson.title} — done. Not because someone graded you. Because you actually did it.
          </p>
          <div className="mt-6 flex flex-col gap-2">
            {nextLesson ? (
              <button
                onClick={() =>
                  navigate({
                    to: "/learn/$skillId/$lessonId",
                    params: { skillId: skill.id, lessonId: nextLesson.id },
                  })
                }
                className="inline-flex items-center justify-center gap-2 rounded-full bg-coral text-coral-foreground px-6 py-3 font-bold shadow-pop-sm hover:shadow-pop transition-all"
              >
                Next: {nextLesson.title} <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <p className="text-sm font-bold text-leaf-foreground">
                🌟 You finished every lesson in {skill.name}!
              </p>
            )}
            <Link
              to="/skills/$skillId"
              params={{ skillId: skill.id }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-6 py-3 font-bold hover:bg-muted transition-colors"
            >
              Back to {skill.name}
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Top bar */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-background/80 border-b border-border/60">
        <div className="mx-auto max-w-3xl px-4 py-3 flex items-center gap-4">
          <Link
            to="/skills/$skillId"
            params={{ skillId: skill.id }}
            className="flex-shrink-0 p-2 rounded-full hover:bg-secondary"
            aria-label="Exit lesson"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="flex-1">
            <div className="h-3 rounded-full bg-secondary overflow-hidden">
              <motion.div
                className={`h-full bg-${skill.color}`}
                animate={{ width: `${progress}%` }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
              />
            </div>
          </div>
          <span className="text-xs font-bold text-muted-foreground tabular-nums">
            {stepIdx + 1}/{totalSteps}
          </span>
        </div>
      </header>

      <main className="flex-1 mx-auto max-w-3xl w-full px-4 py-8">
        <div className="mb-4 text-sm font-bold text-muted-foreground">
          {skill.emoji} {skill.name} · {lesson.emoji} {lesson.title}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={stepIdx}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="rounded-[2rem] bg-card border-2 border-border shadow-pop-sm p-6 sm:p-8 min-h-[320px]"
          >
            {step.kind === "read" && (
              <div>
                <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-coral">
                  <Sparkles className="h-3.5 w-3.5" /> Read & learn
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold">{step.title}</h2>
                <p className="mt-4 text-lg whitespace-pre-line leading-relaxed">{step.body}</p>
              </div>
            )}

            {step.kind === "watch" && (
              <div>
                <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-sky-foreground">
                  ▶ Watch
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold">{step.title}</h2>
                <div className="mt-4 aspect-video rounded-2xl overflow-hidden bg-black">
                  <iframe
                    src={`https://www.youtube.com/embed/${step.youtubeId}`}
                    title={step.title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                {step.body && <p className="mt-4 text-muted-foreground">{step.body}</p>}
              </div>
            )}

            {step.kind === "quiz" && (
              <div>
                <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-leaf-foreground">
                  ? Quick check
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold">{step.question}</h2>
                <div className="mt-5 grid gap-3">
                  {step.options.map((opt: string, i: number) => {
                    const isPicked = quizPicked === i;
                    const isCorrect = step.answer === i;
                    const showState = quizPicked !== null;
                    return (
                      <button
                        key={i}
                        onClick={() => quizPicked === null && setQuizPicked(i)}
                        disabled={showState}
                        className={[
                          "text-left px-4 py-3 rounded-2xl border-2 font-semibold transition-all",
                          !showState && "border-border bg-secondary/40 hover:border-coral hover:bg-secondary",
                          showState && isCorrect && "border-leaf bg-leaf/15",
                          showState && isPicked && !isCorrect && "border-destructive bg-destructive/10",
                          showState && !isPicked && !isCorrect && "border-border opacity-50",
                        ]
                          .filter(Boolean)
                          .join(" ")}
                      >
                        {opt}
                        {showState && isCorrect && <Check className="inline ml-2 h-4 w-4" />}
                      </button>
                    );
                  })}
                </div>
                {quizPicked !== null && step.explain && (
                  <p className="mt-4 text-sm text-muted-foreground">{step.explain}</p>
                )}
              </div>
            )}

            {step.kind === "do" && (
              <DoStep
                title={step.title}
                body={step.body}
                promptForInput={step.promptForInput}
                value={getNote(skill.id, lesson.id, stepIdx)}
                onChange={(v) => saveNote(skill.id, lesson.id, stepIdx, v)}
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Nav */}
        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            onClick={back}
            disabled={stepIdx === 0}
            className="px-5 py-3 rounded-full bg-secondary font-bold disabled:opacity-40 hover:bg-muted transition-colors"
          >
            Back
          </button>
          <button
            onClick={advance}
            disabled={step.kind === "quiz" && quizPicked === null}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-coral text-coral-foreground font-bold shadow-pop-sm hover:shadow-pop disabled:opacity-50 disabled:shadow-none transition-all"
          >
            {stepIdx === totalSteps - 1 ? "Finish lesson" : "Continue"} <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </main>
    </div>
  );
}

function DoStep({
  title,
  body,
  promptForInput,
  value,
  onChange,
}: {
  title: string;
  body: string;
  promptForInput?: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-coral">
        ✋ Do it
      </span>
      <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold">{title}</h2>
      <p className="mt-4 text-lg whitespace-pre-line leading-relaxed">{body}</p>
      {promptForInput && (
        <label className="mt-5 block">
          <span className="text-sm font-bold text-muted-foreground">{promptForInput}</span>
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Type your answer here (saved on your device)"
            rows={3}
            className="mt-2 w-full rounded-2xl border-2 border-border bg-background p-3 text-base focus:border-coral focus:outline-none"
          />
        </label>
      )}
    </div>
  );
}
