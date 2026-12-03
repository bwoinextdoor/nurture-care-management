import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { moduleDescriptions } from "@/lib/navigation";

export function ModulePlaceholder({ module }: { module: string }) {
  const item = moduleDescriptions[module];
  if (!item) return null;
  return <div className="mx-auto max-w-7xl space-y-6"><PageHeader eyebrow="Phase 1 placeholder" title={item.title} description={item.description}/><EmptyState title={`${item.title} is not connected yet`} description="This route establishes the approved application structure. Workflows, access rules and data will be implemented only in their planned phase after stakeholder confirmation."/></div>;
}
