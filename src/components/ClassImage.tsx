import Image from "next/image";
import { sanityImg } from "@/sanity/image";

/**
 * The one place class images are rendered (cards, carousel, detail hero).
 * Always a 16:9 box. The image is shown WHOLE (never cropped): a 16:9 upload
 * fills the box exactly; any other shape is centered over a blurred copy of
 * itself. Standard upload size: 1600 x 900 px (16:9).
 */
export default function ClassImage({
  url,
  width,
  sizes,
  priority,
  hoverZoom,
}: {
  url: string;
  width: number;
  sizes: string;
  priority?: boolean;
  hoverZoom?: boolean;
}) {
  return (
    <>
      <Image
        src={sanityImg(url, { w: 240, fit: "max" })}
        alt=""
        aria-hidden
        fill
        sizes="25vw"
        className="scale-125 object-cover blur-2xl"
      />
      <Image
        src={sanityImg(url, { w: width, h: Math.round((width * 9) / 16), fit: "max" })}
        alt=""
        fill
        priority={priority}
        sizes={sizes}
        className={`object-contain ${hoverZoom ? "transition duration-700 group-hover:scale-105" : ""}`}
      />
    </>
  );
}
