import Card from "../../ui/Card";
import { projects } from "./proyects";


const ProjectsSection = () => {
  return (
    <section id="projects" className="px-8 py-16 max-w-6xl mx-auto">
      <h3 className="text-2xl font-semibold mb-8">Projects</h3>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <Card
            key={project.to}
            title={project.title}
            description={project.description}
            to={project.to}
            tags={project.tags}
          />
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection