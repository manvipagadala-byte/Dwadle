import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import ReminderWatcher from "@/components/layout/ReminderWatcher";

export const metadata: Metadata = {
  title: "Curiosity Engine",
  description: "Learn one fascinating thing every day. Connect it with something completely unexpected.",
};

const themeScript = `try{var t=localStorage.getItem("ce-theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400&family=IBM+Plex+Mono:wght@400;500&family=Public+Sans:wght@400;500;600&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Navbar />
        <main className="mx-auto max-w-5xl px-5 pb-24 pt-10">{children}</main>
        <ReminderWatcher />
        <footer className="border-t border-beige/60 py-8 text-center text-xs text-warm-gray dark:border-ink-700">
          Learn one fascinating thing every day.
        </footer>
      </body>
    </html>
  );
}
