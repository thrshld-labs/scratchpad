import { describe, expect, it } from "vitest";
import { devEventId } from "@/lib/fixtures/events";
import {
  getEvent,
  listEvents,
  listMembers,
  listPledges,
  listProposals,
  listVenues,
} from "./index";

describe("api adapter (fixtures)", () => {
  it("lists the seeded events", async () => {
    const events = await listEvents();
    expect(events.length).toBeGreaterThan(0);
    expect(events[0].title).toBe("An Evening With Dead Crafty");
    expect(events[0].threshold).toBe(80);
    expect(events[0].pledged).toBe(62);
  });

  it("finds an event by id", async () => {
    const event = await getEvent(devEventId);
    expect(event?.venueName).toBe("Camp & Furnace");
    expect(event?.pledgeDeadline).toBe("2027-03-01T23:59:59Z");
  });

  it("returns nothing for an unknown event", async () => {
    expect(await getEvent("evt_missing")).toBeUndefined();
  });

  it("lists proposals with their lifecycle state", async () => {
    const proposals = await listProposals();
    expect(proposals.map((p) => p.state)).toContain("Submitted");
    expect(proposals[0].state).toBe("Draft");
  });

  it("lists venues with capacity", async () => {
    const venues = await listVenues();
    expect(venues[0]).toMatchObject({
      name: "Camp & Furnace",
      capacity: 120,
    });
  });

  it("lists pledges for an event with authorisation status", async () => {
    const pledges = await listPledges(devEventId);
    expect(pledges.length).toBe(2);
    expect(pledges.every((p) => p.status === "pending")).toBe(true);
    expect(pledges[0].amount).toBe(18);
  });

  it("lists members with roles", async () => {
    const members = await listMembers();
    expect(members[0]).toMatchObject({ email: "caitlin@example.com", role: "admin" });
  });

  it("returns copies, not the fixture arrays themselves", async () => {
    const first = await listEvents();
    first.pop();
    expect((await listEvents()).length).toBe(1);
  });
});
