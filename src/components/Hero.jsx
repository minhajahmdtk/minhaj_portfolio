import Navbar from "./Navbar.jsx";
import Container from "./Container.jsx";
import ResumeDownloads from "./ResumeDownloads.jsx";
import HeroPhotoBackground from "./HeroPhotoBackground.jsx";
import { profile } from "../data/profile.js";

export default function Hero() {
  return (
    <section id="profile" className="relative isolate flex min-h-svh flex-col bg-[#0b0d12] font-montserrat text-white">
      <HeroPhotoBackground />
      <Navbar />
      <div className="hero-stage relative isolate flex flex-1 items-center justify-center py-16 sm:py-24">
        <Container className="relative z-10 flex flex-col items-center text-center">
          <div className="m-5 w-full motion-safe:animate-enter motion-safe:[animation-delay:0.5s] lg:w-2/3">
            <h1 className="mb-2 text-heading font-bold tracking-[0.5px]">{profile.name}</h1>
            <p className="mb-3 text-lg font-semibold">{profile.designation}</p>
            <p className="mx-auto mb-3 max-w-2xl leading-relaxed text-white/85">{profile.introduction}</p>
            <p className="mb-2 text-sm text-white/75">{profile.location}</p>
            <p className="text-sm font-semibold">{profile.availability}</p>
            <div className="my-4 flex flex-col justify-center gap-4 sm:flex-row">
              <ResumeDownloads />
              <a href="#projects" className="inline-block rounded-[15px] border border-white/25 bg-white/12 px-3 py-1.5 transition-colors duration-300 hover:bg-white/25 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4">View Projects</a>
            </div>
            <div className="mt-[30px] flex justify-center gap-4">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <img src="/assets/linkedin.png" width="35" className="h-auto cursor-pointer invert transition duration-300 motion-safe:hover:-translate-y-1.5 motion-safe:hover:scale-[1.08] hover:brightness-110" alt="LinkedIn Profile" />
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <img src="/assets/github.png" width="35" className="h-auto cursor-pointer invert transition duration-300 motion-safe:hover:-translate-y-1.5 motion-safe:hover:scale-[1.08] hover:brightness-110" alt="GitHub Profile" />
              </a>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
