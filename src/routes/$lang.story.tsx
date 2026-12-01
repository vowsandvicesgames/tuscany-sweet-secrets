import { createFileRoute } from "@tanstack/react-router";
import { StoryPage, storyHead } from "@/components/pages/StoryPage";
import { asLocale } from "@/i18n";

export const Route = createFileRoute("/$lang/story")({
  head: ({ params }) => storyHead(asLocale(params.lang)),
  component: StoryPage,
});
