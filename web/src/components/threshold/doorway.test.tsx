import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Doorway } from "./doorway";

describe("Doorway", () => {
  it("is exposed as an image named for the threshold doorway", () => {
    render(<Doorway fill={0.5} />);
    expect(screen.getByRole("img", { name: /doorway/i })).toBeInTheDocument();
  });

  it("describes how far the light has risen", () => {
    render(<Doorway fill={0.75} />);
    expect(
      screen.getByRole("img", { name: /doorway, 75% lit/i })
    ).toBeInTheDocument();
  });

  it("clamps fill between empty and fully open", () => {
    render(<Doorway fill={1.8} />);
    expect(
      screen.getByRole("img", { name: /doorway, 100% lit/i })
    ).toBeInTheDocument();
  });
});
