import ProjectCard from "./ProjectCard";

function ProjectList({ projects }) {
  return (
    <section className="project-section">
      <div className="project-list">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </div>
    </section>
  );
}

export default ProjectList;
