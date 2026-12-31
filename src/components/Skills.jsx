import Container from "./Container.jsx";
import { IconCloud } from "./ui/icon-cloud.jsx";
import { dropHeading } from "../animations.js";
import { technologySkills } from "../data/skills.js";

export default function Skills() {
  return (
    <section id="skills" className="mt-[50px] pt-[100px] font-montserrat">
      <Container className="text-center">
        <p className={`mb-4 text-[#212529]/75 ${dropHeading}`}>Explore My</p>
        <h2 className={`mb-[30px] text-heading font-bold tracking-[1px] ${dropHeading}`}>Technical Skills</h2>
        <div className="mb-[50px]">
          <IconCloud items={technologySkills} />
        </div>
      </Container>
    </section>
  );
}
