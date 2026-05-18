import { useCallback, useEffect, useSyncExternalStore } from "react";

const KEY = "skillsprout.progress.v1";

type Progress = {
  // skillId -> lessonId -> completed
  completed: Record<string, Record<string, boolean>>;
  // skillId -> lessonId -> stepIndex -> note
  notes: Record<string, Record<string, Record<number, string>>>;
  streak: { count: number; lastDay: string | null };
};

const empty: Progress = { completed: {}, notes: {}, streak: { count: 0, lastDay: null } };

function read(): Progress {
  if (typeof window === "undefined") return empty;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    return { ...empty, ...parsed };
  } catch {
    return empty;
  }
}

const listeners = new Set<() => void>();
let cache: Progress | null = null;

function getSnapshot(): Progress {
  if (cache === null) cache = read();
  return cache;
}

function getServerSnapshot(): Progress {
  return empty;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function write(next: Progress) {
  cache = next;
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
  }
  listeners.forEach((l) => l());
}

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function bumpStreak(streak: Progress["streak"]): Progress["streak"] {
  const today = todayKey();
  if (streak.lastDay === today) return streak;
  // If lastDay was yesterday, increment, otherwise reset to 1.
  const y = new Date();
  y.setDate(y.getDate() - 1);
  const yesterday = `${y.getFullYear()}-${y.getMonth() + 1}-${y.getDate()}`;
  return {
    count: streak.lastDay === yesterday ? streak.count + 1 : 1,
    lastDay: today,
  };
}

export function useProgress() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const completeLesson = useCallback((skillId: string, lessonId: string) => {
    const cur = getSnapshot();
    write({
      ...cur,
      completed: {
        ...cur.completed,
        [skillId]: { ...(cur.completed[skillId] ?? {}), [lessonId]: true },
      },
      streak: bumpStreak(cur.streak),
    });
  }, []);

  const saveNote = useCallback(
    (skillId: string, lessonId: string, stepIndex: number, value: string) => {
      const cur = getSnapshot();
      write({
        ...cur,
        notes: {
          ...cur.notes,
          [skillId]: {
            ...(cur.notes[skillId] ?? {}),
            [lessonId]: {
              ...(cur.notes[skillId]?.[lessonId] ?? {}),
              [stepIndex]: value,
            },
          },
        },
      });
    },
    [],
  );

  const isLessonComplete = useCallback(
    (skillId: string, lessonId: string) => Boolean(state.completed[skillId]?.[lessonId]),
    [state],
  );

  const skillProgress = useCallback(
    (skillId: string, totalLessons: number) => {
      const done = Object.values(state.completed[skillId] ?? {}).filter(Boolean).length;
      return { done, total: totalLessons, percent: totalLessons ? Math.round((done / totalLessons) * 100) : 0 };
    },
    [state],
  );

  const getNote = useCallback(
    (skillId: string, lessonId: string, stepIndex: number) =>
      state.notes[skillId]?.[lessonId]?.[stepIndex] ?? "",
    [state],
  );

  const totalCompleted = Object.values(state.completed).reduce(
    (sum, lessons) => sum + Object.values(lessons).filter(Boolean).length,
    0,
  );

  // SSR-safe hydration trigger so first client render reflects localStorage
  useEffect(() => {
    const fresh = read();
    if (JSON.stringify(fresh) !== JSON.stringify(cache)) {
      cache = fresh;
      listeners.forEach((l) => l());
    }
  }, []);

  return {
    state,
    streak: state.streak.count,
    totalCompleted,
    completeLesson,
    saveNote,
    getNote,
    isLessonComplete,
    skillProgress,
  };
}
