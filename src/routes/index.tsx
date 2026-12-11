import { createFileRoute } from "@tanstack/react-router";
import { listLatestPublishedPosts } from "@/lib/blog.functions";
import { HomePage, homeHead } from "@/components/pages/HomePage";

export const Route = createFileRoute("/")({
  loader: () => ({ postsPromise: listLatestPublishedPosts() }),
  head: () => homeHead("en"),
  component: Index,
});

function Index() {
  const { postsPromise } = Route.useLoaderData();
  return <HomePage postsPromise={postsPromise} />;
}
