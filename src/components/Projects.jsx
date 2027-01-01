import Container from "./Container.jsx";
import { cardReveal } from "../animations.js";
import { projects } from "../data/projects.js";

const projectLink = "inline-block rounded-[15px] bg-white/12 px-5 py-2 transition-colors duration-300 group-hover:text-[#e1dede] hover:bg-white/25 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4";

export default function Projects() {
  return (
    <section id="projects" className="mt-[90px] py-12 font-montserrat">
      <Container className="text-center">
        <h2 className={`mb-20 text-heading font-medium tracking-[0.5px] ${cardReveal}`}>Featured Projects</h2>
        <div className="grid items-start justify-center gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div key={project.id} className={`min-w-0 ${cardReveal}`}>
              <article className="group h-full overflow-hidden rounded-[15px] border border-white/15 bg-[#11151a]/80 text-white/90 backdrop-blur-sm transition duration-300 hover:bg-black/90 hover:text-white hover:shadow-card-hover motion-safe:hover:-translate-y-2.5 motion-safe:hover:scale-[1.03]">
                {project.image ? (
                  <img src={project.image} alt={project.alt} loading="lazy" decoding="async" width="600" height="400" className="h-[200px] w-full object-cover transition-transform duration-[400ms] motion-safe:group-hover:scale-105" />
                ) : (
                  <div className="flex h-[200px] flex-col items-center justify-center gap-3 border-b border-white/15 bg-white/5 px-5" aria-label="Incidex screenshot not yet available">
                    <span className="text-2xl font-bold tracking-[0.5px]">{project.name}</span>
                    <span className="text-sm">{project.subtitle}</span>
                  </div>
                )}
                <div className="p-5 text-center">
                  {project.featured && <p className="mb-3 inline-block rounded-full border border-current px-3 py-1 text-xs font-semibold">Featured project</p>}
                  <h3 className="mb-2 text-xl leading-[1.2] font-semibold">{project.name}</h3>
                  {project.subtitle && <p className="mb-2 text-sm font-semibold">{project.subtitle}</p>}
                  <p className="mb-2 text-xs font-medium">{project.category}</p>
                  <p className="mb-4 text-xs">{project.duration}</p>
                  <p className="mb-4 text-sm leading-relaxed">{project.description}</p>
                  <p className="mb-4 text-sm font-medium">{project.technologies.slice(0, 4).join(" · ")}</p>
                  <p className="mb-4 text-sm leading-relaxed">{project.features[0]}</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.name} on GitHub`} className={projectLink}>GitHub</a>}
                    {project.liveDemo && <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} live demo`} className={projectLink}>Live demo</a>}
                  </div>
                  <details className="mt-4 border-t border-current/20 pt-4 text-left">
                    <summary className="cursor-pointer rounded-md text-center text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">View details<span className="sr-only"> for {project.name}</span></summary>
                    <div className="space-y-4 pt-4 text-sm leading-relaxed">
                      <div><h4 className="mb-1 font-bold">Problem</h4><p>{project.problem}</p></div>
                      <div><h4 className="mb-1 font-bold">Technical implementation</h4><p>{project.implementation}</p></div>
                      <div>
                        <h4 className="mb-2 font-bold">Key features</h4>
                        <ul className="list-disc space-y-2 pl-5">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                      </div>
                      <div><h4 className="mb-1 font-bold">Technology stack</h4><p>{project.technologies.join(" · ")}</p></div>
                    </div>
                  </details>
                </div>
              </article>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
