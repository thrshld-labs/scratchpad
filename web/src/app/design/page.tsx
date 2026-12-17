import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Doorway } from "@/components/threshold/doorway";
import { StatusBadge } from "@/components/threshold/status-badge";
import { ThresholdMeter } from "@/components/threshold/threshold-meter";
import { getEvent } from "@/lib/api";
import { devEventId } from "@/lib/fixtures/events";

const swatches = [
  { name: "background", value: "var(--background)" },
  { name: "foreground", value: "var(--foreground)" },
  { name: "card", value: "var(--card)" },
  { name: "primary (brass)", value: "var(--primary)" },
  { name: "accent (teal)", value: "var(--accent)" },
  { name: "destructive", value: "var(--destructive)" },
  { name: "status pending", value: "var(--status-pending)" },
  { name: "status confirmed", value: "var(--status-confirmed)" },
  { name: "status cancelled", value: "var(--status-cancelled)" },
];

export default async function DesignPage() {
  const event = await getEvent(devEventId);

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-12 px-6 py-16">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-medium">Design gallery</h1>
        <p className="text-muted-foreground">
          Every primitive in every state. Drift shows up here first.
        </p>
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-medium">Tokens</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {swatches.map((swatch) => (
            <div
              key={swatch.name}
              className="flex items-center gap-3 border border-border p-3"
            >
              <span
                aria-hidden
                className="size-8 border border-border"
                style={{ background: swatch.value }}
              />
              <span className="text-sm">{swatch.name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-medium">Status badge</h2>
        <div className="flex flex-wrap gap-3">
          <StatusBadge status="pending" />
          <StatusBadge status="confirmed" />
          <StatusBadge status="cancelled" />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-medium">Threshold meter</h2>
        <div className="flex max-w-md flex-col gap-6">
          <ThresholdMeter pledged={12} threshold={80} />
          <ThresholdMeter pledged={62} threshold={80} />
          <ThresholdMeter pledged={80} threshold={80} />
          <ThresholdMeter pledged={100} threshold={80} />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-medium">Doorway</h2>
        <div className="grid max-w-md grid-cols-3 gap-4">
          <Doorway fill={0} />
          <Doorway fill={0.5} />
          <Doorway fill={1} />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-medium">Buttons</h2>
        <div className="flex flex-wrap gap-3">
          <Button>Pledge {event ? `£${event.pricePerPledge}` : ""}</Button>
          <Button variant="secondary">Back</Button>
          <Button variant="outline">Copy link</Button>
          <Button variant="ghost">Details</Button>
          <Button variant="destructive">Cancel</Button>
          <Button variant="link">Learn more</Button>
          <Button disabled>Launch</Button>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-medium">Fields</h2>
        <div className="flex max-w-sm flex-col gap-2">
          <Label htmlFor="design-threshold">Pledges needed</Label>
          <Input id="design-threshold" defaultValue={event?.threshold ?? 80} />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-medium">Card</h2>
        <Card className="max-w-sm">
          <CardHeader>
            <CardTitle>{event?.title ?? "Event"}</CardTitle>
            <CardDescription>{event?.venueName ?? "Venue"}</CardDescription>
          </CardHeader>
          <CardContent>
            {event ? `${event.pledged} of ${event.threshold} pledged` : null}
          </CardContent>
        </Card>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-medium">Badges &amp; divider</h2>
        <div className="flex flex-wrap gap-2">
          <Badge>Pilot</Badge>
          <Badge variant="secondary">Draft</Badge>
          <Badge variant="outline">Liverpool</Badge>
          <Badge variant="destructive">Cancelled</Badge>
        </div>
        <Separator />
      </section>
    </main>
  );
}
