import Container from "./Container.jsx";
import { dropHeading, dropIn, imageReveal } from "../animations.js";
import { skills, skillPositions, skillCategories } from "../data/skills.js";

export default function Skills() {
  return (
    <section id="skills" className="mt-[50px] pt-[100px] font-montserrat">
      <Container className="text-center">
        <p className={`mb-4 text-[#212529]/75 ${dropHeading}`}>Explore My</p>
        <h2 className={`mb-[30px] text-heading font-bold tracking-[1px] ${dropHeading}`}>Technical Skills</h2>
        <div className="relative mb-[50px] grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-4 lg:block lg:h-[500px]">
          {skillPositions.map(([id, position]) => (
            <div key={id} className={`group flex min-w-0 flex-col items-center text-center transition-transform duration-300 motion-safe:hover:scale-125 lg:absolute ${position} ${dropIn}`}>
              <i aria-hidden="true" className={`${skills[id].icon} colored block text-[50px] transition-transform duration-300 motion-safe:group-hover:scale-125`} />
              <span className="text-sm font-semibold transition-transform duration-300 motion-safe:group-hover:scale-125">{skills[id].name}</span>
            </div>
          ))}
        </div>
        <div className="grid gap-6 text-left md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map(({ title, context, items }) => (
            <div key={title} className={`rounded-[15px] border border-black/18 bg-white/12 p-5 ${imageReveal}`}>
              <h3 className="mb-1 text-lg font-bold">{title}</h3>
              <p className="mb-3 text-sm text-[#212529]/75">{context}</p>
              <ul className="flex flex-wrap gap-2">
                {items.map((id) => <li key={id} className="rounded-lg bg-white/12 px-2 py-1 text-sm">{skills[id].name}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
