import { createFileRoute } from "@tanstack/react-router";
import { StudioPage, studioHead } from "@/components/pages/StudioPage";
import { asLocale } from "@/i18n";

export const Route = createFileRoute("/$lang/studio")({
  head: ({ params }) => studioHead("en" === params.lang ? "en" : asLocale(params.lang)),
  component: StudioPage,
});
