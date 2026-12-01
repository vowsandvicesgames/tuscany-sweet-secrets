import { createFileRoute } from "@tanstack/react-router";
import { StudioPage, studioHead } from "@/components/pages/StudioPage";

export const Route = createFileRoute("/studio")({
  head: () => studioHead("en"),
  component: StudioPage,
});
