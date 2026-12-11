import { createFileRoute } from "@tanstack/react-router";
import { listLatestPublishedPosts } from "@/lib/blog.functions";
import { HomePage, homeHead } from "@/components/pages/HomePage";
import { asLocale } from "@/i18n";

export const Route = createFileRoute("/$lang/")({
  loader: () => ({ postsPromise: listLatestPublishedPosts() }),
  head: ({ params }) => homeHead(asLocale(params.lang)),
  component: LocalizedHome,
});

function LocalizedHome() {
  const { postsPromise } = Route.useLoaderData();
  return <HomePage postsPromise={postsPromise} />;
}
