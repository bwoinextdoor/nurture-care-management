import { SearchView } from "@/features/search/search-view";

export const instant = false;

export default async function SearchPage({ searchParams }: PageProps<"/search">) {
  const { q } = await searchParams;
  return <SearchView query={typeof q === "string" ? q : ""}/>;
}
