import type { StoryDefault } from "@ladle/react";
import { Doorway } from "@/components/threshold/doorway";

export default {
  title: "Threshold/Doorway",
} satisfies StoryDefault;

export const Closed = () => <Doorway fill={0} className="max-w-xs" />;

export const HalfLit = () => <Doorway fill={0.5} className="max-w-xs" />;

export const Open = () => <Doorway fill={1} className="max-w-xs" />;
