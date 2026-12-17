import type { StoryDefault, Story } from "@ladle/react";
import { StatusBadge } from "./status-badge";

export default {
  title: "Threshold/Status badge",
} satisfies StoryDefault;

export const Pending: Story = () => <StatusBadge status="pending" />;

export const Confirmed: Story = () => <StatusBadge status="confirmed" />;

export const Cancelled: Story = () => <StatusBadge status="cancelled" />;
