import { createFileRoute } from "@tanstack/react-router";
import { Episode2Page, episode2Head } from "@/components/pages/Episode2Page";
import { asLocale } from "@/i18n";

export const Route = createFileRoute("/$lang/episode-2")({
  head: ({ params }) => episode2Head(asLocale(params.lang)),
  component: Episode2Page,
});
