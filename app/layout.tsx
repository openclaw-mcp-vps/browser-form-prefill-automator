import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FormFill Pro — Auto-fill repetitive forms across any website",
  description: "Browser extension that learns form patterns and auto-fills repetitive data entry across different sites. Built for freelancers and remote workers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9154caaa-2467-49a3-80bf-741dfbf1a789"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
