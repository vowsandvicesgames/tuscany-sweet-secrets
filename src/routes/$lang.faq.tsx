import { createFileRoute } from "@tanstack/react-router";
import { FaqPage, faqHead } from "@/components/pages/FaqPage";
import { asLocale } from "@/i18n";

export const Route = createFileRoute("/$lang/faq")({
  head: ({ params }) => faqHead(asLocale(params.lang)),
  component: FaqPage,
});
