import { useRef, useState } from "react";
import Icon from "./Icon.jsx";
import { profile } from "../data/profile.js";
import { visiblePublications } from "../data/publications.js";

export const navigation = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#certifications", label: "Certifications" },
  ...(visiblePublications.length ? [{ href: "#publications", label: "Research" }] : []),
  { href: "#contact", label: "Contact" },
];

export const navigationLink = "relative block px-2 py-2 font-medium text-[#212529] transition-colors duration-300 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-[#e1dede] after:transition-[width] after:duration-300 hover:after:w-full focus-visible:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef(null);

  return (
    <nav aria-label="Main navigation" className="absolute inset-x-0 top-2.5 z-50 px-3 py-2 font-[Arial,sans-serif]" id="heroNav" onKeyDown={(event) => {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    }}>
      <div className="mx-auto my-px flex w-full max-w-[1140px] flex-col items-center justify-center rounded-[40px] bg-white/12 px-6 py-2.5 text-center backdrop-blur-[12px] xl:flex-row xl:text-left">
        <a className="mb-2 py-[5px] text-xl leading-normal font-bold xl:mr-[0.8rem] xl:mb-0 xl:shrink-0" href="#profile" onClick={() => setIsOpen(false)}>
          {profile.name}
        </a>
        <button ref={toggleRef} className="cursor-pointer rounded-md border border-black/15 px-3 py-1 text-black/65 focus-visible:outline-2 focus-visible:outline-offset-4 xl:hidden" type="button" aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={isOpen} aria-controls="navbarNav" onClick={() => setIsOpen((open) => !open)}>
          <Icon name={isOpen ? "close" : "menu"} className="size-[30px]" />
        </button>
        <div className={`${isOpen ? "flex" : "hidden"} w-full justify-center xl:flex xl:w-auto xl:justify-end`} id="navbarNav">
          <ul className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 xl:flex-nowrap">
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <a className={navigationLink} href={href} onClick={() => setIsOpen(false)}>{label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
