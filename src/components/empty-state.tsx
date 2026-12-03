import { Construction } from "lucide-react";
import { Panel } from "@/components/ui/panel";

export function EmptyState({ title, description }: { title: string; description: string }) {
  return <Panel className="flex min-h-72 flex-col items-center justify-center p-8 text-center"><span className="mb-4 rounded-full bg-primary/10 p-4 text-primary"><Construction aria-hidden="true" /></span><h2 className="text-lg font-semibold">{title}</h2><p className="mt-2 max-w-lg text-sm text-muted-foreground">{description}</p></Panel>;
}
