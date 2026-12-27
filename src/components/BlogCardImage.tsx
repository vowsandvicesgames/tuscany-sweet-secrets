import { useState } from "react";
import logo from "@/assets/sweet-sin-logo.png";

export function BlogCardImage({
  title,
  thumbnail,
  cover,
  className = "",
}: {
  title: string;
  thumbnail: string | null;
  cover: string | null;
  className?: string;
}) {
  const [failedSources, setFailedSources] = useState<string[]>([]);
  const source = [thumbnail, cover].find(
    (url) => url?.trim() && !failedSources.includes(url),
  );

  return (
    <img
      src={source || logo}
      alt={source ? title : "Sweet Sin of Tuscany"}
      loading="lazy"
      decoding="async"
      width={800}
      height={450}
      onError={source ? () => setFailedSources((failed) => [...failed, source]) : undefined}
      className={`${source ? "object-cover" : "object-contain p-6 bg-background/60"} ${className}`}
    />
  );
}