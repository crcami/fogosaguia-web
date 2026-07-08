import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { ThemeProvider } from "@/features/theme/ThemeContext";
import "@/styles/globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fogos Águia",
  description:
    "Catálogo premium de fogos de artifício — ilumine seus momentos especiais.",
  icons: {
    icon: "/logo-head.svg",
    shortcut: "/logo-head.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={outfit.variable}
      suppressHydrationWarning
      data-theme="dark"
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('fogos-theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}else{var p=window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.setAttribute('data-theme',p?'dark':'light');}}catch(e){}})();`,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
