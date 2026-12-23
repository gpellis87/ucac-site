"use client";

import { useState } from "react";
import { Play } from "lucide-react";

// Video hosts (YouTube, Google Drive) can set cookies as soon as their player
// loads, so nothing is requested from them until the visitor presses play.
export default function VideoEmbed({ src, title }: { src: string; title: string }) {
  const [load, setLoad] = useState(false);

  if (load) {
    return (
      <iframe
        src={src}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        // Keep keyboard users where they were once the button is replaced.
        ref={(frame) => frame?.focus()}
        className="absolute inset-0 h-full w-full border-0"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setLoad(true)}
      className="absolute inset-0 flex h-full w-full flex-col items-center justify-center gap-3 bg-[#1a1a1a] p-4 text-center text-white focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
    >
      <Play size={36} aria-hidden="true" />
      <span className="text-sm font-semibold uppercase tracking-[0.14em]">
        Play video<span className="sr-only">: {title}</span>
      </span>
      <span className="max-w-sm text-xs text-white/80">
        The video is hosted by Google or YouTube, which may set cookies once it loads.
      </span>
    </button>
  );
}
