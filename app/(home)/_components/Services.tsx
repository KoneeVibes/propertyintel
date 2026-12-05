import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SearchX } from "lucide-react";
import { FileSearch } from "lucide-react";
import { CompassRoseIcon } from "@/components/icons/CompassRoseIcon";

export function Services() {
  const services = [
    {
      id: 1,
      title: "Search a propery",
      icon: SearchX,
      content:
        "Share the location, property type, title details, and any documents you have. We’ll review the information and carry out the requested due diligence.",
      textLink: "Search a property",
      href: "/search"
    },
    {
      id: 2,
      icon: CompassRoseIcon,
      title: "Track your search",
      content:
        "Use your email or request ID to see your current stage, from request received through review, due diligence, and report ready.",
      textLink: "Track a search",
      href: "/track"
    },
    {
      id: 3,
      icon: FileSearch,
      title: "Get legal guidance",
      content:
        "Speak with Capstone about your findings and the legal steps that may come next for your property transaction.",
      textLink: "Explore",
      href:"/contact"
    },
  ];
  return (
    <section className="px-5 sm:px-8 lg:px-22 section-y pt-1!">
      <div className="mb-4">
        <h2 className="text-h2 text-surface font-bold">One Place to Move</h2>
        <h2 className="text-h2 text-surface font-bold italic">
          Your property plans forward
        </h2>
      </div>

      <p className="max-w-md text-body">
        Whether you are checking a property or preparing transaction documents,
        the process starts here
      </p>

      <div className="grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-3 mt-10 lg:mt-14">
        {services.map((sr) => (
          <div
            key={sr.id}
            className={`group p-9 flex flex-col gap-4 rounded-xl transition-colors duration-500 bg-tint hover:bg-primary shadow-xs`}
          >
            <div className="bg-[#C9E1FF] rounded-full flex size-20 items-center justify-center transition-colors duration-300 group-hover:bg-white/20">
                <sr.icon className="size-8 text-primary transition-colors duration-300 group-hover:text-white" />
            </div>

            <h3
              className={`text-black text-h3 font-bold transition-colors duration-300 group-hover:text-bg `}
            >
              {sr.title}
            </h3>

            <p
              className={`text-text transition-colors duration-300 group-hover:text-[#E1EEFF]`}
            >
              {sr.content}
            </p>

            <Link
              href={sr.href}
              className={`mt-auto font-medium flex items-center gap-2 text-primary transition-colors duration-300 group-hover:text-tint`}
            >
              <span>{sr.textLink}</span>
              <ChevronRight size={16} />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
