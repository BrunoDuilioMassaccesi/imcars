"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Props {
  photos: string[];
  title: string;
}

export default function GalleryClient({ photos, title }: Props) {
  const [active, setActive] = useState(0);

  if (!photos.length) {
    return (
      <div className="aspect-video bg-zinc-900 border border-white/10 rounded-2xl flex items-center justify-center text-zinc-600">
        <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3" />
          <rect width="13" height="9" x="9" y="11" rx="1" />
          <circle cx="11.5" cy="20.5" r=".5" />
          <circle cx="19.5" cy="20.5" r=".5" />
        </svg>
      </div>
    );
  }

  return (
    <div>
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-zinc-900 mb-3 group">
        <Image
          src={photos[active]}
          alt={`${title} — foto ${active + 1}`}
          fill
          className="object-cover"
          priority
        />
        {photos.length > 1 && (
          <>
            <button
              onClick={() => setActive((a) => (a - 1 + photos.length) % photos.length)}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 hover:bg-black/80 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => setActive((a) => (a + 1) % photos.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 hover:bg-black/80 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronRight size={20} />
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/60 text-white text-xs px-3 py-1 rounded-full">
              {active + 1} / {photos.length}
            </div>
          </>
        )}
      </div>

      {photos.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {photos.map((p, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`relative shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-colors ${
                i === active ? "border-red-500" : "border-transparent hover:border-white/30"
              }`}
            >
              <Image src={p} alt="" fill className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
