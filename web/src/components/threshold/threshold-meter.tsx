import { cn } from "@/lib/utils";

export function ThresholdMeter({
  pledged,
  threshold,
  className,
}: {
  pledged: number;
  threshold: number;
  className?: string;
}) {
  const safeThreshold = threshold > 0 ? threshold : 1;
  const met = pledged >= threshold && threshold > 0;
  const remaining = Math.max(threshold - pledged, 0);
  const percent = Math.min((pledged / safeThreshold) * 100, 100);

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-baseline justify-between text-sm">
        <span>
          {pledged} of {threshold} pledged
        </span>
        <span className={met ? "text-status-confirmed" : "text-muted-foreground"}>
          {met ? "Threshold met" : `${remaining} more and the show is on`}
        </span>
      </div>
      <div
        role="progressbar"
        aria-label="Pledges toward threshold"
        aria-valuenow={pledged}
        aria-valuemin={0}
        aria-valuemax={threshold}
        className="h-2 w-full overflow-hidden rounded-full bg-muted"
      >
        <div
          className={cn(
            "h-full rounded-full transition-[width] duration-500",
            met ? "bg-status-confirmed" : "bg-status-pending"
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
