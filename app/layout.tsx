import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Key Security Scanner — Find Exposed Secrets in Your Codebase",
  description: "Automated scanner that finds hardcoded API keys and secrets in repositories. Upload your repo or connect GitHub and get a detailed security report instantly."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="97ba4d60-47c5-4160-baeb-b7c70699c4aa"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
