import { Navbar } from "@/components/layout/Navbar";

const homeNav = [
  {label: "Home", href: "/"},
  { label: "Why PropertyIntel", href: "/#whyPropertyIntel" },
  { label: "How it works", href: "/#howItWorks" },
  { label: "Legal consultancy", href: "/#legalConsultancy" },
  { label: "Track a search", href: "/track" },
];

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar items={homeNav} cta={{ label: "Start a search", href: "/search" }} />
      {children}
    </>
  );
}
