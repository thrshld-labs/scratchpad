import type { ReactNode } from "react";
import "../src/app/globals.css";

export const Provider = ({ children }: { children?: ReactNode }) => (
  <div
    className="bg-background text-foreground p-6"
    style={
      {
        "--font-sans": '"IBM Plex Sans", ui-sans-serif, system-ui, sans-serif',
        "--font-heading": 'Fraunces, ui-serif, Georgia, "Times New Roman", serif',
      } as React.CSSProperties
    }
  >
    {children}
  </div>
);
