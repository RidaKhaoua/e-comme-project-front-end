import { inter, lora } from "@/fonts/fonts";
import "./globals.css";
import { cn } from "@/lib/utils";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";

import Providers from "@/providers";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", "font-sans", inter.variable)}
    >
      <body className={`min-h-screen ${inter.variable} ${lora.variable}`}>
        <>
          {/* Header */}
          <Providers>
            <Header />
            {children}
            {/* Footer */}
            <Footer />
          </Providers>
        </>
      </body>
    </html>
  );
}
