import { events } from "@/lib/fixtures/events";
import { pledges } from "@/lib/fixtures/pledges";
import { proposals } from "@/lib/fixtures/proposals";
import { venues } from "@/lib/fixtures/venues";
import { members } from "@/lib/fixtures/members";
import type { Event, Member, Pledge, Proposal, Venue } from "./types";

export type {
  Event,
  EventStatus,
  Member,
  MemberRole,
  Pledge,
  PledgeStatus,
  Proposal,
  ProposalState,
  Venue,
} from "./types";

export function listEvents(): Promise<Event[]> {
  return Promise.resolve([...events]);
}

export function getEvent(id: string): Promise<Event | undefined> {
  return Promise.resolve(events.find((event) => event.id === id));
}

export function listProposals(): Promise<Proposal[]> {
  return Promise.resolve([...proposals]);
}

export function listVenues(): Promise<Venue[]> {
  return Promise.resolve([...venues]);
}

export function listPledges(eventId: string): Promise<Pledge[]> {
  return Promise.resolve(pledges.filter((pledge) => pledge.eventId === eventId));
}

export function listMembers(): Promise<Member[]> {
  return Promise.resolve([...members]);
}
