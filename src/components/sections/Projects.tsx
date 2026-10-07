import ProjectsCarousel from "./ProjectsCarousel";
import EmberField from "@/components/ui/ember-field";

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section relative scroll-mt-20 overflow-hidden"
    >
      <EmberField />

      <div className="wrap relative z-10">
        <div>
          <p className="eyebrow">SELECTED WORK</p>
          <h2
            id="projects-heading"
            className="h-display mt-3 text-3xl sm:text-4xl md:text-5xl lg:text-6xl"
          >
            Flagship Engineering
          </h2>
        </div>

        <div className="mt-10 sm:mt-14">
          <ProjectsCarousel />
        </div>
      </div>
    </section>
  );
}
