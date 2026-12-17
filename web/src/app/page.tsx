import Link from "next/link";
import { Doorway } from "@/components/threshold/doorway";
import { StatusBadge } from "@/components/threshold/status-badge";
import { ThresholdMeter } from "@/components/threshold/threshold-meter";
import { getEvent } from "@/lib/api";
import { devEventId } from "@/lib/fixtures/events";
import { pledgeStatusFor } from "@/lib/api/mapping";

const swatches = [
  { name: "background", value: "var(--background)" },
  { name: "foreground", value: "var(--foreground)" },
  { name: "primary (brass)", value: "var(--primary)" },
  { name: "accent (teal)", value: "var(--accent)" },
  { name: "status pending", value: "var(--status-pending)" },
  { name: "status confirmed", value: "var(--status-confirmed)" },
  { name: "status cancelled", value: "var(--status-cancelled)" },
];

export default async function Home() {
  const event = await getEvent(devEventId);

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 px-6 py-16">
      <header className="flex flex-col gap-2">
        <p className="text-sm tracking-wide text-muted-foreground uppercase">
          Threshold · frontend foundations
        </p>
        <h1 className="text-4xl font-medium tracking-tight">
          Standing at the door, waiting for it to open.
        </h1>
        <p className="max-w-prose text-muted-foreground">
          Fixture-backed shell. No engine yet — every number below comes from
          the adapter seam, ready to be swapped for REST.
        </p>
      </header>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {swatches.map((swatch) => (
          <div
            key={swatch.name}
            className="flex items-center gap-2 border border-border p-2"
          >
            <span
              aria-hidden
              className="size-6 border border-border"
              style={{ background: swatch.value }}
            />
            <span className="text-xs text-muted-foreground">{swatch.name}</span>
          </div>
        ))}
      </section>

      {event ? (
        <section className="grid gap-8 border border-border bg-card p-6 sm:grid-cols-[180px_1fr]">
          <Doorway fill={event.pledged / event.threshold} />
          <div className="flex flex-col justify-center gap-4">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-medium">{event.title}</h2>
              <StatusBadge status={pledgeStatusFor(event.status)} />
            </div>
            <p className="text-sm text-muted-foreground">
              {event.venueName} · £{event.pricePerPledge} per pledge
            </p>
            <ThresholdMeter
              pledged={event.pledged}
              threshold={event.threshold}
            />
            <p className="text-sm text-muted-foreground">
              Authorised now. Charged only if the show is on.
            </p>
          </div>
        </section>
      ) : null}

      <nav className="flex gap-6 text-sm">
        <Link className="underline underline-offset-4" href="/design">
          Design gallery →
        </Link>
        <Link className="underline underline-offset-4" href="/dev/login">
          Dev session →
        </Link>
      </nav>
    </main>
  );
}
