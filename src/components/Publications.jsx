import Container from "./Container.jsx";
import SectionHeading from "./SectionHeading.jsx";
import InfoCard from "./InfoCard.jsx";
import { visiblePublications } from "../data/publications.js";

export default function Publications() {
  if (!visiblePublications.length) return null;

  return (
    <section id="publications" className="py-12 font-montserrat">
      <Container>
        <SectionHeading>Research Publications</SectionHeading>
        <div className="grid gap-6">
          {visiblePublications.map(({ title, venue, date, authors, doi, url }) => (
            <InfoCard key={url}>
              <h3 className="mb-3 text-xl font-bold">{title}</h3>
              <p>{authors.join(", ")}</p>
              <p className="my-2">{venue} · {date}</p>
              {doi && <p className="mb-3 break-words">DOI: {doi}</p>}
              <a href={url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Read publication</a>
            </InfoCard>
          ))}
        </div>
      </Container>
    </section>
  );
}
