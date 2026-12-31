import Container from "./Container.jsx";
import { imageReveal } from "../animations.js";
import SectionHeading from "./SectionHeading.jsx";
import { profile } from "../data/profile.js";

export default function About() {
  return (
    <section id="about" className="py-12 font-montserrat">
      <Container>
        <SectionHeading>About Me</SectionHeading>
        <div className="grid items-center gap-x-6 lg:grid-cols-12">
          <div className={`mb-6 text-center lg:col-span-5 lg:mb-0 ${imageReveal}`}>
            <img src="/assets/Minhaj_AhammedTk.jpg" alt="Minhaj Ahammed TK outdoors" width="366" height="484" loading="lazy" decoding="async" className="mx-auto h-auto w-[300px] max-w-full rounded-2xl shadow-profile transition duration-[400ms] motion-safe:hover:scale-115" />
          </div>
          <div className={`space-y-4 text-left leading-relaxed text-[#212529]/75 lg:col-span-7 ${imageReveal}`}>
            {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </Container>
    </section>
  );
}
