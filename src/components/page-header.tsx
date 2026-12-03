export function PageHeader({ title, description, eyebrow }: { title: string; description: string; eyebrow?: string }) {
  return <div className="space-y-1"><p className="text-sm font-semibold text-primary">{eyebrow}</p><h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1><p className="max-w-3xl text-sm text-muted-foreground sm:text-base">{description}</p></div>;
}
