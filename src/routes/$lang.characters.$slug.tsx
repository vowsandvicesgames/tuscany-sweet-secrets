import { createFileRoute, notFound } from "@tanstack/react-router";
import { CharacterNotFound, CharacterPage, characterHead } from "@/components/pages/CharacterPage";
import { getCharacter } from "@/lib/characters";
import { asLocale } from "@/i18n";
import { loadStories } from "@/i18n/stories";

export const Route = createFileRoute("/$lang/characters/$slug")({
  loader: async ({ params }) => {
    const c = getCharacter(params.slug);
    if (!c) throw notFound();
    const stories = await loadStories(asLocale(params.lang));
    return { slug: c.slug, story: stories[c.slug] };
  },
  head: ({ params, loaderData }) => characterHead(loaderData?.slug, asLocale(params.lang)),
  notFoundComponent: CharacterNotFound,
  component: LocalizedCharacter,
});

function LocalizedCharacter() {
  const { slug, story } = Route.useLoaderData();
  return <CharacterPage slug={slug} {...(story ? { story } : {})} />;
}
