"use client";

import { useState } from "react";

const DEFAULT_FALLBACK =
  "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=800&q=60";

/** <img> that swaps to a fallback if the source fails to load. */
export default function SmartImage({
  src,
  fallback = DEFAULT_FALLBACK,
  alt = "",
  className,
}: {
  src: string | null | undefined;
  fallback?: string;
  alt?: string;
  className?: string;
}) {
  const [current, setCurrent] = useState(src || fallback);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={current}
      alt={alt}
      loading="lazy"
      className={className}
      onError={() => {
        if (current !== fallback) setCurrent(fallback);
      }}
    />
  );
}
