import Container from "./Container.jsx";
import Icon from "./Icon.jsx";
import { imageReveal } from "../animations.js";
import SectionHeading from "./SectionHeading.jsx";
import { profile } from "../data/profile.js";

const highlights = [
  { href: "https://vjec.ac.in/", icon: "education", title: "Education", description: "BTech Computer Science" },
  { href: "#experience", icon: "workspace", title: "Internships", description: "MERN & Python/Django" },
];

export default function About() {
  return (
    <section id="about" className="py-12 font-montserrat">
      <Container>
        <SectionHeading>About Me</SectionHeading>
        <div className="grid items-center gap-x-6 lg:grid-cols-12">
          <div className={`mb-6 text-center lg:col-span-5 lg:mb-0 ${imageReveal}`}>
            <img src="/assets/Minhaj_AhammedTk.jpg" alt="Minhaj Ahammed TK outdoors" width="366" height="484" loading="lazy" decoding="async" className="mx-auto h-auto w-[300px] max-w-full rounded-2xl shadow-profile transition duration-[400ms] motion-safe:hover:scale-115" />
          </div>
          <div className="lg:col-span-7">
            <div className={`mb-6 grid gap-x-6 text-center md:grid-cols-2 ${imageReveal}`}>
              {highlights.map(({ href, icon, title, description }) => (
                <a key={title} href={href} target={href.startsWith("https:") ? "_blank" : undefined} rel={href.startsWith("https:") ? "noopener noreferrer" : undefined} className="group mb-4 flex cursor-pointer flex-col items-center rounded-[15px] border border-black/18 bg-white/12 p-4 text-black shadow-sm transition duration-300 hover:bg-black hover:text-[#e1dede] hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-offset-4 motion-safe:hover:-translate-y-2.5 motion-safe:hover:scale-[1.03]">
                  <Icon name={icon} className="mb-2 size-8" />
                  <h3 className="mb-2 text-xl leading-[1.2] font-bold">{title}</h3>
                  <p className="text-[#555] transition-colors group-hover:text-[#e1dede]">{description}</p>
                </a>
              ))}
              <div className="space-y-4 text-left leading-relaxed text-[#212529]/75 md:col-span-2">
                {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
