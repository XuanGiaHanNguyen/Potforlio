import { Image, Maximize2 } from "lucide-react";

interface WikiThumbnailProps {
  caption: string;
  src?: string;
  // "none" = no float, for use inside a gallery grid
  align?: "left" | "right" | "none";
  width?: number | string;
  // Placeholder shape, e.g. "4/3", "3/4", "16/9"
  aspect?: string;
}

export function WikiThumbnail({
  caption,
  src,
  align = "right",
  width = 300,
  aspect = "4/3",
}: WikiThumbnailProps) {
  const placement =
    align === "none"
      ? ""
      : align === "left"
        ? "float-left clear-left mr-5"
        : "float-right clear-right ml-5";

  return (
    <figure
      className={`${placement} mb-4 border border-[#c8ccd1] bg-[#f8f9fa] p-[3px]`}
      style={{ width }}
    >
      {src ? (
        <img src={src} alt={caption} className="w-full border border-[#c8ccd1]" />
      ) : (
        <div
          className="w-full border border-[#c8ccd1] bg-[#eaecf0] flex flex-col items-center justify-center gap-2 text-[#a2a9b1]"
          style={{ aspectRatio: aspect }}
        >
          <Image className="w-14 h-14" strokeWidth={1} />
          <span className="text-xs text-[#72777d]">Image placeholder</span>
        </div>
      )}
      <figcaption className="text-[0.82rem] leading-snug text-[#202122] px-[3px] pt-[5px] pb-[3px]">
        <Maximize2
          className="float-right ml-1.5 mt-0.5 w-3.5 h-3.5 text-[#72777d]"
          aria-hidden
        />
        {caption}
      </figcaption>
    </figure>
  );
}
