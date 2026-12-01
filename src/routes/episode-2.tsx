import { createFileRoute } from "@tanstack/react-router";
import { Episode2Page, episode2Head } from "@/components/pages/Episode2Page";

export const Route = createFileRoute("/episode-2")({
  head: () => episode2Head("en"),
  component: Episode2Page,
});
