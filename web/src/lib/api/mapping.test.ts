import { describe, expect, it } from "vitest";
import { pledgeStatusFor } from "./mapping";

describe("pledgeStatusFor", () => {
  it("treats a proposed event as a pending pledge", () => {
    expect(pledgeStatusFor("Proposed")).toBe("pending");
  });

  it("treats a confirmed event as a confirmed pledge", () => {
    expect(pledgeStatusFor("Confirmed")).toBe("confirmed");
  });

  it("treats a cancelled event as a released pledge", () => {
    expect(pledgeStatusFor("Cancelled")).toBe("cancelled");
  });
});
