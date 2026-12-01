import { createFileRoute } from "@tanstack/react-router";
import { AvnPage, avnHead } from "@/components/pages/AvnPage";
import { asLocale } from "@/i18n";

export const Route = createFileRoute("/$lang/adult-visual-novels")({
  head: ({ params }) => avnHead("en" === params.lang ? "en" : asLocale(params.lang)),
  component: AvnPage,
});
