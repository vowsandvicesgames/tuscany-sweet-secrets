import { createFileRoute } from "@tanstack/react-router";
import { GamesPage, worldHead } from "@/components/pages/GamesPage";
import { asLocale } from "@/i18n";
import { loadStories } from "@/i18n/stories";

export const Route = createFileRoute("/$lang/world")({
  loader: async ({ params }) => ({ stories: await loadStories(asLocale(params.lang)) }),
  head: ({ params }) => worldHead(asLocale(params.lang)),
  component: LocalizedGames,
});

function LocalizedGames() {
  const { stories } = Route.useLoaderData();
  return <GamesPage stories={stories} />;
}
