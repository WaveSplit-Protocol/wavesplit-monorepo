import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WaveSplit",
  description: "Split payments on Stellar",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
