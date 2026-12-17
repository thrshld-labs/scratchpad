import { describe, expect, it } from "vitest";
import { getEvent, listEvents, listProposals, listVenues } from "./index";

describe("api adapter (fixtures)", () => {
  it("lists the seeded events", () => {
    const events = listEvents();
    expect(events.length).toBeGreaterThan(0);
    expect(events[0].title).toBe("An Evening With Dead Crafty");
    expect(events[0].threshold).toBe(80);
    expect(events[0].pledged).toBe(62);
  });

  it("finds an event by id", () => {
    const event = getEvent("evt_dead_crafty");
    expect(event?.venueName).toBe("Camp & Furnace");
  });

  it("returns nothing for an unknown event", () => {
    expect(getEvent("evt_missing")).toBeUndefined();
  });

  it("lists proposals with their lifecycle state", () => {
    const proposals = listProposals();
    expect(proposals.map((p) => p.state)).toContain("Submitted");
    expect(proposals[0].state).toBe("Draft");
  });

  it("lists venues with capacity", () => {
    const venues = listVenues();
    expect(venues[0]).toMatchObject({
      name: "Camp & Furnace",
      capacity: 120,
    });
  });
});
