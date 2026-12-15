import coupleAsset from "@/assets/fox-couple.webp.asset.json";
import faceAsset from "@/assets/fox-face.webp.asset.json";
import greetingAsset from "@/assets/fox-greeting.webp.asset.json";
import lanternAsset from "@/assets/fox-lantern.webp.asset.json";
import mainAsset from "@/assets/fox-main.webp.asset.json";
import moonAsset from "@/assets/fox-moon.webp.asset.json";
import readingAsset from "@/assets/fox-reading.webp.asset.json";
import { cn } from "@/lib/utils";

const POSES = {
  main: { src: mainAsset.url, width: 769, height: 900, alt: "오래된 사주책을 안고 있는 여우 서재지기" },
  greeting: { src: greetingAsset.url, width: 891, height: 900, alt: "손을 흔들며 인사하는 여우 서재지기" },
  reading: { src: readingAsset.url, width: 900, height: 886, alt: "사주책을 펼쳐 읽고 있는 여우 서재지기" },
  lantern: { src: lanternAsset.url, width: 854, height: 900, alt: "등불을 들고 살펴보는 여우 서재지기" },
  couple: { src: coupleAsset.url, width: 900, height: 682, alt: "붉은 실로 이어진 두 마리의 여우" },
  moon: { src: moonAsset.url, width: 900, height: 671, alt: "구름 위에서 초승달을 바라보는 여우" },
  face: { src: faceAsset.url, width: 240, height: 240, alt: "여우 서재지기" },
} as const;

export type FoxPose = keyof typeof POSES;

interface FoxProps {
  pose: FoxPose;
  className?: string;
  /** True for the first image a visitor sees on the page. */
  priority?: boolean;
  /** Hide from screen readers when the image is purely decorative. */
  decorative?: boolean;
}

export function Fox({ pose, className, priority = false, decorative = false }: FoxProps) {
  const image = POSES[pose];
  return (
    <img
      src={image.src}
      width={image.width}
      height={image.height}
      alt={decorative ? "" : image.alt}
      {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
      decoding="async"
      draggable={false}
      className={cn("h-auto select-none", className)}
    />
  );
}
