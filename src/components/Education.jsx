import Container from "./Container.jsx";
import SectionHeading from "./SectionHeading.jsx";
import InfoCard from "./InfoCard.jsx";
import Icon from "./Icon.jsx";
import { education } from "../data/education.js";

export default function Education() {
  return (
    <section id="education" className="py-12 font-montserrat">
      <Container>
        <SectionHeading>Education</SectionHeading>
        <div className="grid gap-6 md:grid-cols-2">
          {education.map(({ degree, institution, university, duration, grade, location, primary }) => (
            <InfoCard key={degree} className={primary ? "md:col-span-2" : ""}>
              <Icon name="education" className="mb-3 size-8" />
              <h3 className="mb-2 text-xl font-bold">{degree}</h3>
              <p className="mb-1 font-semibold">{institution}</p>
              {university && <p className="mb-2">{university}</p>}
              <p className="text-sm leading-relaxed">{duration} · {location}</p>
              <p className="mt-3 font-semibold">{grade}</p>
            </InfoCard>
          ))}
        </div>
      </Container>
    </section>
  );
}
