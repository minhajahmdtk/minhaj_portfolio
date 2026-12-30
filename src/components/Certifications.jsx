import Container from "./Container.jsx";
import SectionHeading from "./SectionHeading.jsx";
import InfoCard from "./InfoCard.jsx";
import { certifications } from "../data/certifications.js";

export default function Certifications() {
  return (
    <section id="certifications" className="py-12 font-montserrat">
      <Container>
        <SectionHeading>Certifications</SectionHeading>
        <div className="grid gap-6 md:grid-cols-2">
          {certifications.map(({ title, issuer, year, credentialUrl }) => (
            <InfoCard key={title}>
              <h3 className="mb-3 text-lg font-bold">{title}</h3>
              <p>{issuer} · {year}</p>
              {credentialUrl && <a href={credentialUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block underline underline-offset-4">View credential</a>}
            </InfoCard>
          ))}
        </div>
      </Container>
    </section>
  );
}
