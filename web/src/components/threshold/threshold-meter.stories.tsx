import type { StoryDefault } from "@ladle/react";
import { ThresholdMeter } from "@/components/threshold/threshold-meter";

export default {
  title: "Threshold/Threshold meter",
} satisfies StoryDefault;

export const Early = () => <ThresholdMeter pledged={12} threshold={80} />;

export const Close = () => <ThresholdMeter pledged={62} threshold={80} />;

export const Met = () => <ThresholdMeter pledged={80} threshold={80} />;
