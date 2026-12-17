import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Provider } from "../../.ladle/components";

const storyModules = import.meta.glob<Record<string, unknown>>(
  "../**/*.stories.{ts,tsx}",
  { eager: true }
);

const storyEntries = Object.entries(storyModules).flatMap(
  ([modulePath, module]) =>
    Object.entries(module)
      .filter(([name]) => name !== "default")
      .map(([name, story]) => ({ modulePath, name, story }))
);

describe("ladle stories", () => {
  it("finds at least one story", () => {
    expect(storyEntries.length).toBeGreaterThan(0);
  });

  it.each(storyEntries)("renders $modulePath → $name", ({ story }) => {
    expect(() => {
      const Story = story as React.ComponentType;
      render(
        <Provider>
          <Story />
        </Provider>
      );
    }).not.toThrow();
  });
});
