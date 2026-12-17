export type EventStatus = "Proposed" | "Confirmed" | "Cancelled";

export interface Event {
  id: string;
  title: string;
  venueName: string;
  startsAt: string;
  pledged: number;
  threshold: number;
  pricePerPledge: number;
  status: EventStatus;
}

export type ProposalState = "Draft" | "Submitted" | "Approved" | "Rejected";

export interface Proposal {
  id: string;
  title: string;
  venueName: string;
  state: ProposalState;
}

export interface Venue {
  id: string;
  name: string;
  address: string;
  capacity: number;
}

export type MemberRole = "admin" | "agent" | "staff";

export interface Member {
  id: string;
  email: string;
  role: MemberRole;
}
