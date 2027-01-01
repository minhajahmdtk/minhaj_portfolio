import Container from "./Container.jsx";
import Icon from "./Icon.jsx";
import { slideLeft, slideRight } from "../animations.js";
import { profile } from "../data/profile.js";

const contacts = [
  { label: profile.email, href: `mailto:${profile.email}`, icon: "mail", animation: slideLeft },
  { label: profile.phone, href: profile.phoneHref, icon: "phone", animation: slideRight },
];

export default function Contact() {
  return (
    <section id="contact" className="mt-[50px] mb-[90px] overflow-x-clip py-12 font-poppins">
      <Container className="text-center">
        <p className={`mb-4 text-white/70 ${slideLeft}`}>Get in Touch</p>
        <h2 className={`mb-6 text-heading font-medium tracking-[0.5px] ${slideRight}`}>Contact Me</h2>
        <p className="mb-6">{profile.location}</p>
        <div className="flex flex-col justify-center gap-6 md:flex-row">
          {contacts.map(({ label, href, icon, animation }) => (
            <div key={icon} className={`w-full md:w-5/12 ${animation}`}>
              <a href={href} className="group flex h-full cursor-pointer flex-col items-center justify-center gap-4 rounded-[15px] border border-white/15 bg-[#11151a]/80 p-4 backdrop-blur-sm transition duration-[350ms] hover:bg-black/90 hover:text-white hover:shadow-contact-hover focus-visible:outline-2 focus-visible:outline-offset-4 motion-safe:hover:-translate-y-1.5 md:flex-row">
                <Icon name={icon} className="size-6 transition duration-[600ms] motion-safe:group-hover:scale-110" />
                <span className="min-w-0 break-all text-white/90 transition-colors group-hover:text-white">{label}</span>
              </a>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm">
          <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-[15px] bg-white/12 px-4 py-2 transition-colors hover:bg-black hover:text-white">WhatsApp</a>
          <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Open Gmail</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">LinkedIn</a>
        </div>
      </Container>
    </section>
  );
}
