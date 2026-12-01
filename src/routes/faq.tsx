import { createFileRoute } from "@tanstack/react-router";
import { FaqPage, faqHead } from "@/components/pages/FaqPage";

export const Route = createFileRoute("/faq")({
  head: () => faqHead("en"),
  component: FaqPage,
});
