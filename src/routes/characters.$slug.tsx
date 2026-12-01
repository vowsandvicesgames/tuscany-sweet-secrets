import { createFileRoute, notFound } from "@tanstack/react-router";
import { CharacterNotFound, CharacterPage, characterHead } from "@/components/pages/CharacterPage";
import { getCharacter } from "@/lib/characters";

export const Route = createFileRoute("/characters/$slug")({
  loader: ({ params }) => {
    const c = getCharacter(params.slug);
    if (!c) throw notFound();
    return { slug: c.slug };
  },
  head: ({ loaderData }) => characterHead(loaderData?.slug, "en"),
  notFoundComponent: CharacterNotFound,
  component: EnglishCharacter,
});

function EnglishCharacter() {
  const { slug } = Route.useLoaderData();
  return <CharacterPage slug={slug} />;
}
