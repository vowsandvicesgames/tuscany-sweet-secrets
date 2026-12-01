import { createFileRoute } from "@tanstack/react-router";
import { GamesPage, worldHead } from "@/components/pages/GamesPage";

export const Route = createFileRoute("/world")({
  head: () => worldHead("en"),
  component: () => <GamesPage />,
});
