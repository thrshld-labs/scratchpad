import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ThresholdMeter } from "./threshold-meter";

describe("ThresholdMeter", () => {
  it("reports pledges out of the threshold", () => {
    render(<ThresholdMeter pledged={62} threshold={80} />);
    expect(screen.getByText("62 of 80 pledged")).toBeInTheDocument();
  });

  it("exposes progress to assistive technology", () => {
    render(<ThresholdMeter pledged={62} threshold={80} />);
    const meter = screen.getByRole("progressbar", { name: /threshold/i });
    expect(meter).toHaveAttribute("aria-valuenow", "62");
    expect(meter).toHaveAttribute("aria-valuemax", "80");
  });

  it("announces how many more pledges are needed", () => {
    render(<ThresholdMeter pledged={62} threshold={80} />);
    expect(screen.getByText("18 more and the show is on")).toBeInTheDocument();
  });

  it("announces the threshold is met once reached", () => {
    render(<ThresholdMeter pledged={80} threshold={80} />);
    expect(screen.getByText("Threshold met")).toBeInTheDocument();
  });

  it("shows overshoot rather than trimming pledges to the threshold", () => {
    render(<ThresholdMeter pledged={100} threshold={80} />);
    expect(screen.getByText("100 of 80 pledged")).toBeInTheDocument();
    expect(screen.getByText("Threshold met")).toBeInTheDocument();
  });

  it("copes with a zero threshold", () => {
    render(<ThresholdMeter pledged={0} threshold={0} />);
    expect(screen.getByText("0 of 0 pledged")).toBeInTheDocument();
  });
});
