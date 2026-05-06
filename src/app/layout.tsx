import type { Metadata } from "next";
import "./globals.css";
import SWRProvider from "@/components/providers/SWRProvider";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_URL ?? "http://localhost:3000"),
  title: "Rio ao Vivo — Portal em Tempo Real da Cidade do Rio de Janeiro",
  description:
    "Acompanhe em tempo real o clima, trânsito, transporte público, segurança, praias e muito mais da cidade do Rio de Janeiro.",
  keywords: ["Rio de Janeiro", "tempo real", "transporte", "trânsito", "segurança", "praias", "clima"],
  openGraph: {
    title: "Rio ao Vivo",
    description: "Portal em tempo real da Cidade do Rio de Janeiro",
    images: ["/og-image.jpg"],
    locale: "pt_BR",
    type: "website",
  },
  manifest: "/manifest.json",
  icons: { icon: "/icon-192.png", apple: "/icon-192.png" },
};

// Blocking script injected before page renders — prevents flash of wrong theme
const themeScript = `
(function(){
  try {
    var t = localStorage.getItem('rio-theme');
    if (t === 'dark') document.documentElement.classList.add('dark');
  } catch(e){}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <head>
        {/* Anti-flash: apply theme class before first paint */}
        {/* eslint-disable-next-line react/no-danger */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full bg-[var(--background)]">
        <SWRProvider>
          <ThemeProvider>
            {children}
          </ThemeProvider>
        </SWRProvider>
      </body>
    </html>
  );
}
