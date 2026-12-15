import { pageMetadata } from "./metadata";
import { Fredoka, Inter_Tight } from "next/font/google";
import "./globals.css";

const display = Fredoka({
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const body = Inter_Tight({
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata = pageMetadata(
  "/",
  "Smells Phishy | Scam checks for iPhone",
  "Check a screenshot, photo or message for possible scam warning signs. See what stood out and what to do next. Free with fair-use limits.",
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body
        style={{
          margin: 0,
          background: "#081433",
          color: "#F5F0E1",
          fontFamily: "var(--font-body), system-ui, sans-serif",
        }}
      >
        {children}
      </body>
    </html>
  );
}
