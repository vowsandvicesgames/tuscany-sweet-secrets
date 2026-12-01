import { createFileRoute } from "@tanstack/react-router";
import { listPublishedPosts } from "@/lib/blog.functions";
import { HomePage, homeHead, type BlogPost } from "@/components/pages/HomePage";
import { asLocale } from "@/i18n";

export const Route = createFileRoute("/$lang/")({
  loader: () => listPublishedPosts(),
  head: ({ params }) => homeHead(asLocale(params.lang)),
  component: LocalizedHome,
});

function LocalizedHome() {
  const { posts } = Route.useLoaderData() as { posts: BlogPost[] };
  return <HomePage posts={posts} />;
}
