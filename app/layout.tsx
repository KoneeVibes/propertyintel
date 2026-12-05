import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Geist } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { cn } from "@/lib/utils";
import {Toaster} from "sonner";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-sans",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  style: ["normal"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://propertyintel-78bgwrwbm-deztinis-projects.vercel.app/"), 
  title: {
    default: "PropertyIntel | Property Due Diligence in Nigeria",
    template: "%s | PropertyIntel",
  },
  description:
    "Check a property before you buy. Submit the details online, track your search, and get a due diligence report from the Capstone team.",
  openGraph: {
    title: "PropertyIntel | Property Due Diligence in Nigeria",
    description:
      "Check a property before you buy. Submit the details online, track your search, and get a due diligence report.",
    siteName: "PropertyIntel",
    locale: "en_NG",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", inter.variable, plusJakartaSans.variable, "font-sans", geist.variable)}
    >
      <body className="min-h-full flex flex-col">
        <QueryProvider>
          {children}
          <Toaster position="top-right" richColors closeButton />
          <Footer />
        </QueryProvider>
      </body>
    </html>
  );
}
