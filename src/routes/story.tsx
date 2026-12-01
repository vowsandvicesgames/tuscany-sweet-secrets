import { createFileRoute } from "@tanstack/react-router";
import { StoryPage, storyHead } from "@/components/pages/StoryPage";

export const Route = createFileRoute("/story")({
  head: () => storyHead("en"),
  component: StoryPage,
});
