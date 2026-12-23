import { Navbar } from "@/components/layout/Navbar";

const searchNav = [
  { label: "Home", href: "/" },
  { label: "Contact Us", href: "/contact" },
];

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar
        items={searchNav}
        cta={{ label: "Start a search", href: "/search" }}
        paddingClassName="pl-6 pr-5 sm:pr-8 lg:pl-10 lg:pr-22"
      />
      {children}
    </>
  );
}
