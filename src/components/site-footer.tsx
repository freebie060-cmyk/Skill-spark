export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-background/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 text-sm text-muted-foreground flex flex-col sm:flex-row gap-2 items-center justify-between">
        <p>© {new Date().getFullYear()} SkillSprout — kids deserve more than grades.</p>
        <p>Made with 🌱 for curious humans.</p>
      </div>
    </footer>
  );
}
