import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource/noto-sans-jp/700.css";
import "@fontsource/noto-sans-jp/900.css";
import "@fontsource/orbitron/700.css";
import "@fontsource/orbitron/900.css";
import "@fontsource/rajdhani/500.css";
import "@fontsource/rajdhani/700.css";
import "../ui/styles.css";
import "../ui/contact.css";

export const metadata: Metadata = {
  title: "NEON//DISTRICT",
  description: "Procedural cyberpunk buildings in Three.js and Next.js",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  );
}
