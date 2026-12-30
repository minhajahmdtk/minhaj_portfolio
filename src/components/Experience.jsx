import Container from "./Container.jsx";
import SectionHeading from "./SectionHeading.jsx";
import InfoCard from "./InfoCard.jsx";
import { experiences } from "../data/experience.js";

export default function Experience() {
  return (
    <section id="experience" className="py-12 font-montserrat">
      <Container>
        <SectionHeading>Professional Experience</SectionHeading>
        <div className="grid gap-6">
          {experiences.map(({ organization, role, duration, location, contributions, technologies }) => (
            <InfoCard key={organization}>
              <div className="mb-4 flex flex-col justify-between gap-2 md:flex-row">
                <div>
                  <h3 className="mb-1 text-xl font-bold">{role}</h3>
                  <p className="font-semibold">{organization}</p>
                </div>
                <div className="text-sm leading-relaxed md:text-right">
                  <p>{duration}</p>
                  <p>{location}</p>
                </div>
              </div>
              <ul className="mb-5 list-disc space-y-2 pl-5 leading-relaxed">
                {contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
              </ul>
              <p className="text-sm leading-relaxed"><span className="font-semibold">Technologies: </span>{technologies.join(" · ")}</p>
            </InfoCard>
          ))}
        </div>
      </Container>
    </section>
  );
}
