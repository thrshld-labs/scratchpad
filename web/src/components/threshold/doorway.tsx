"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

export function Doorway({
  fill,
  className,
}: {
  fill: number;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const clamped = Math.min(Math.max(fill, 0), 1);
  const lightHeight = 200 * clamped;

  return (
    <svg
      role="img"
      aria-label={`Doorway, ${Math.round(clamped * 100)}% lit`}
      viewBox="0 0 220 220"
      className={cn("h-auto w-full text-foreground", className)}
    >
      <defs>
        <linearGradient id={`${uid}-light`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.05" />
        </linearGradient>
        <clipPath id={`${uid}-frame`}>
          <path d="M40 210 V90 C40 45 70 20 110 20 C150 20 180 45 180 90 V210 Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-frame)`}>
        <rect x="0" y="0" width="220" height="220" className="fill-panel" />
        <rect
          x="0"
          y={210 - lightHeight}
          width="220"
          height={lightHeight}
          fill={`url(#${uid}-light)`}
        />
      </g>
      <path
        d="M40 210 V90 C40 45 70 20 110 20 C150 20 180 45 180 90 V210"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
      <line
        x1="20"
        y1="210"
        x2="200"
        y2="210"
        stroke="currentColor"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
