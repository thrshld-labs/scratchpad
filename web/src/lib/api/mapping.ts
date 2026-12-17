import type { EventStatus, PledgeStatus } from "./types";

export function pledgeStatusFor(status: EventStatus): PledgeStatus {
  switch (status) {
    case "Confirmed":
      return "confirmed";
    case "Cancelled":
      return "cancelled";
    default:
      return "pending";
  }
}
