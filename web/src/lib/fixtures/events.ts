import type { Event } from "@/lib/api/types";

export const events: Event[] = [
  {
    id: "evt_dead_crafty",
    title: "An Evening With Dead Crafty",
    venueName: "Camp & Furnace",
    startsAt: "2027-03-12T19:00:00Z",
    pledgeDeadline: "2027-03-01T23:59:59Z",
    pledged: 62,
    threshold: 80,
    pricePerPledge: 18,
    status: "Proposed",
  },
];

export const devEventId = events[0].id;
