import { events } from "@/lib/fixtures/events";
import { proposals } from "@/lib/fixtures/proposals";
import { venues } from "@/lib/fixtures/venues";
import type { Event, Proposal, Venue } from "./types";

export type { Event, EventStatus, Member, MemberRole, Proposal, ProposalState, Venue } from "./types";

export function listEvents(): Event[] {
  return events;
}

export function getEvent(id: string): Event | undefined {
  return events.find((event) => event.id === id);
}

export function listProposals(): Proposal[] {
  return proposals;
}

export function listVenues(): Venue[] {
  return venues;
}
