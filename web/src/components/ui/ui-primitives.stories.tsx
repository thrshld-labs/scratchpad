import type { StoryDefault, Story } from "@ladle/react";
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

export default {
  title: "UI/Primitives",
} satisfies StoryDefault;

export const Buttons: Story = () => (
  <div className="flex flex-wrap items-center gap-3">
    <Button>Pledge £18</Button>
    <Button variant="secondary">Back</Button>
    <Button variant="outline">Copy link</Button>
    <Button variant="ghost">Details</Button>
    <Button variant="destructive">Cancel</Button>
    <Button variant="link">Learn more</Button>
    <Button disabled>Launch</Button>
  </div>
);

export const Fields: Story = () => (
  <div className="flex max-w-sm flex-col gap-2">
    <Label htmlFor="threshold">Pledges needed</Label>
    <Input id="threshold" defaultValue="80" />
  </div>
);

export const CardExample: Story = () => (
  <Card className="max-w-sm">
    <CardHeader>
      <CardTitle>An Evening With Dead Crafty</CardTitle>
      <CardDescription>Camp &amp; Furnace</CardDescription>
    </CardHeader>
    <CardContent>62 of 80 pledged</CardContent>
  </Card>
);

export const Badges: Story = () => (
  <div className="flex gap-2">
    <Badge>Pilot</Badge>
    <Badge variant="secondary">Draft</Badge>
    <Badge variant="outline">Liverpool</Badge>
    <Badge variant="destructive">Cancelled</Badge>
  </div>
);

export const Dividers: Story = () => (
  <div className="flex max-w-sm flex-col gap-4">
    <span>Above</span>
    <Separator />
    <span>Below</span>
  </div>
);
