export default function SkillBadge({ name }: { name: string }) {
  return (
    <span className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm font-medium transition-colors hover:border-primary/50 hover:text-primary">
      {name}
    </span>
  );
}
