import Navbar from "./Navbar.jsx";
import Container from "./Container.jsx";
import ResumeDownloads from "./ResumeDownloads.jsx";
import { profile } from "../data/profile.js";

export default function Hero() {
  return (
    <section id="profile" className="relative flex min-h-screen items-center py-32 font-montserrat">
      <Navbar />
      <Container className="flex flex-col items-center text-center">
        <div className="mt-[70px] mb-6 motion-safe:animate-enter lg:mb-0" id="image">
          <img src="/assets/Minhaj1.JPG" alt="Portrait of Minhaj Ahammed TK" width="1222" height="1196" fetchpriority="high" className="h-auto w-[220px] max-w-full rounded-full shadow-profile transition duration-300 motion-safe:hover:-translate-y-1.5 motion-safe:hover:scale-[1.08] hover:brightness-110" />
        </div>
        <div className="m-5 w-full motion-safe:animate-enter motion-safe:[animation-delay:0.5s] lg:w-2/3">
          <h1 className="mb-2 text-heading font-bold tracking-[0.5px]">{profile.name}</h1>
          <p className="mb-3 text-lg font-semibold">{profile.designation}</p>
          <p className="mx-auto mb-3 max-w-2xl leading-relaxed">{profile.introduction}</p>
          <p className="mb-2 text-sm">{profile.location}</p>
          <p className="text-sm font-semibold">{profile.availability}</p>
          <div className="my-4 flex flex-col justify-center gap-4 sm:flex-row">
            <ResumeDownloads />
            <a href="#projects" className="inline-block rounded-[15px] border border-black/18 bg-white/12 px-3 py-1.5 transition-colors duration-300 hover:bg-white/25 hover:text-[#e1dede] focus-visible:outline-2 focus-visible:outline-offset-4">View Projects</a>
          </div>
          <div className="mt-[30px] flex justify-center gap-4">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <img src="/assets/linkedin.png" width="35" className="h-auto cursor-pointer transition duration-300 motion-safe:hover:-translate-y-1.5 motion-safe:hover:scale-[1.08] hover:brightness-110" alt="LinkedIn Profile" />
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              <img src="/assets/github.png" width="35" className="h-auto cursor-pointer transition duration-300 motion-safe:hover:-translate-y-1.5 motion-safe:hover:scale-[1.08] hover:brightness-110" alt="GitHub Profile" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
