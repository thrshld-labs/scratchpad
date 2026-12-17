import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Badge } from "./badge";
import { Button } from "./button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./card";
import { Input } from "./input";
import { Label } from "./label";
import { Separator } from "./separator";

describe("ui primitives", () => {
  it("renders a button with its label", () => {
    render(<Button>Pledge £18</Button>);
    expect(screen.getByRole("button", { name: "Pledge £18" })).toBeEnabled();
  });

  it("renders a disabled button as disabled", () => {
    render(<Button disabled>Launch</Button>);
    expect(screen.getByRole("button", { name: "Launch" })).toBeDisabled();
  });

  it("renders an input with its label", () => {
    render(
      <>
        <Label htmlFor="threshold">Pledges needed</Label>
        <Input id="threshold" defaultValue="80" />
      </>
    );
    expect(screen.getByLabelText("Pledges needed")).toHaveValue("80");
  });

  it("renders card content as a labelled region", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>An Evening With Dead Crafty</CardTitle>
          <CardDescription>Camp &amp; Furnace</CardDescription>
        </CardHeader>
        <CardContent>62 of 80 pledged</CardContent>
      </Card>
    );
    expect(
      screen.getByText("An Evening With Dead Crafty")
    ).toBeInTheDocument();
    expect(screen.getByText("62 of 80 pledged")).toBeInTheDocument();
  });

  it("renders a badge with its text", () => {
    render(<Badge>Pilot</Badge>);
    expect(screen.getByText("Pilot")).toBeInTheDocument();
  });

  it("renders a separator as a semantic separator", () => {
    render(<Separator />);
    expect(screen.getByRole("separator")).toBeInTheDocument();
  });
});
