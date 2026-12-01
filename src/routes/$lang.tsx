import { createFileRoute, notFound, Outlet } from "@tanstack/react-router";
import { isTranslatedLocale } from "@/i18n";

export const Route = createFileRoute("/$lang")({
  beforeLoad: ({ params }) => {
    if (!isTranslatedLocale(params.lang)) throw notFound();
  },
  component: () => <Outlet />,
});
