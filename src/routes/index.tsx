import { createFileRoute } from "@tanstack/react-router";
import { listPublishedPosts } from "@/lib/blog.functions";
import { HomePage, homeHead, type BlogPost } from "@/components/pages/HomePage";

export const Route = createFileRoute("/")({
  loader: () => listPublishedPosts(),
  head: () => homeHead("en"),
  component: Index,
});

function Index() {
  const { posts } = Route.useLoaderData() as { posts: BlogPost[] };
  return <HomePage posts={posts} />;
}
