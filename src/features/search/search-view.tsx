import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Panel } from "@/components/ui/panel";
import { StatusBadge } from "@/components/ui/status-badge";
import { searchRecords } from "@/features/care-records/mock-data";

const suggestions = ["safeguarding", "cinema", "staffing change", "co-regulation", "kitchen utensils"];

export function SearchView({ query }: { query: string }) {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const results = words.length ? searchRecords.filter((record) => words.every((word) => `${record.title} ${record.excerpt} ${record.module} ${record.date}`.toLowerCase().includes(word))) : [];

  return <div className="mx-auto max-w-5xl space-y-6">
    <PageHeader eyebrow="Saphiah Mensah · Synthetic record index" title="Search care records" description="Search the two-week mock dataset across daily logs, safeguarding records and handovers. Production search will use permission-filtered PostgreSQL full-text search."/>
    <Panel className="p-5"><form action="/search" method="get"><label htmlFor="care-search" className="text-sm font-semibold">Keyword or phrase</label><div className="mt-2 flex gap-2"><div className="relative flex-1"><Search className="absolute left-3 top-3 size-5 text-muted-foreground" aria-hidden="true"/><input id="care-search" name="q" type="search" defaultValue={query} placeholder="Try safeguarding, cinema, staffing change…" className="h-11 w-full rounded-lg border bg-white pl-10 pr-3"/></div><button type="submit" className="rounded-lg bg-primary px-5 text-sm font-semibold text-white hover:bg-primary/90">Search</button></div></form><div className="mt-3 flex flex-wrap gap-2"><span className="text-xs text-muted-foreground">Try:</span>{suggestions.map((suggestion) => <Link key={suggestion} href={`/search?q=${encodeURIComponent(suggestion)}`} className="rounded-full bg-muted px-3 py-1 text-xs font-semibold hover:bg-primary hover:text-white">{suggestion}</Link>)}</div></Panel>
    {query.trim() && <p aria-live="polite" className="text-sm text-muted-foreground">{results.length} result{results.length === 1 ? "" : "s"} for <strong className="text-foreground">“{query}”</strong></p>}
    <div className="space-y-3">{results.map((record) => <Panel key={`${record.module}-${record.id}`} className="p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><StatusBadge tone={record.module === "Safeguarding" ? "danger" : "info"}>{record.module}</StatusBadge><span className="text-xs text-muted-foreground">{record.id} · {record.date}</span></div><h2 className="mt-3 font-semibold">{record.title}</h2><p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">{record.excerpt}</p></div><Link href={record.href} className="inline-flex items-center gap-1 text-sm font-semibold text-primary">Open module <ArrowRight className="size-4"/></Link></div></Panel>)}
      {query.trim() && results.length === 0 && <Panel className="p-8 text-center"><h2 className="font-semibold">No matching authorised records</h2><p className="mt-2 text-sm text-muted-foreground">Try a broader keyword or check the spelling.</p></Panel>}
      {!query.trim() && <Panel className="p-8 text-center"><Search className="mx-auto size-8 text-primary"/><h2 className="mt-3 font-semibold">Enter a keyword to search</h2><p className="mt-2 text-sm text-muted-foreground">Only the current synthetic patient record is indexed in this demonstration.</p></Panel>}
    </div>
  </div>;
}
