import { createFileRoute } from "@tanstack/react-router";
import { AvnPage, avnHead } from "@/components/pages/AvnPage";

export const Route = createFileRoute("/adult-visual-novels")({
  head: () => avnHead("en"),
  component: AvnPage,
});
