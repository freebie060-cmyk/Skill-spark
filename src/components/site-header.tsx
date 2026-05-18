import { Link } from "@tanstack/react-router";
import mascot from "@/assets/mascot.png";
import { useProgress } from "@/hooks/use-progress";
import { Flame } from "lucide-react";

export function SiteHeader() {
  const { streak } = useProgress();
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/70 border-b border-border/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 group">
          <img
            src={mascot}
            alt="SkillSprout mascot"
            width={40}
            height={40}
            className="h-10 w-10 transition-transform group-hover:rotate-[-8deg] group-hover:scale-110"
          />
          <span className="font-display text-xl sm:text-2xl font-bold text-foreground">
            SkillSprout
          </span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2 text-sm font-semibold">
          <Link
            to="/skills"
            className="px-3 py-2 rounded-full hover:bg-secondary transition-colors"
            activeProps={{ className: "px-3 py-2 rounded-full bg-secondary" }}
          >
            Skills
          </Link>
          <Link
            to="/parents"
            className="px-3 py-2 rounded-full hover:bg-secondary transition-colors"
            activeProps={{ className: "px-3 py-2 rounded-full bg-secondary" }}
          >
            For Parents
          </Link>
          {streak > 0 && (
            <span className="ml-1 inline-flex items-center gap-1 rounded-full bg-coral/15 text-coral px-3 py-1.5 text-sm font-bold">
              <Flame className="h-4 w-4" />
              {streak}
            </span>
          )}
        </nav>
      </div>
    </header>
  );
}
