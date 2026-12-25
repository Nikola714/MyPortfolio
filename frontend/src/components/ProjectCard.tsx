export type Project = {
  title: string;
  description: string;
  category: "webDevelopment" | "3d" | "graphicDesign" | "other";
  image?: string;
  video?: string;
  url?: string;
};

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
return (
  <article className="project-card">
    {/* show project image if then exist */}
    {project.image && (
    <img src={project.image} alt={project.title} className="project-card-img" />
    )}

    {/* show project video if then exist */}
    {project.video && (
    <video src={project.video} controls className="project-card-video" />
    )}

    {/* project title */}
    <h3>{project.title}</h3>

    {/* show project description */}
    <p>{project.description}</p>

    {/* show project url if then exist */}
    {project.url && (
    <a href={project.url} target="_blank" rel="noopener noreferrer">
        Åpne prosjektet
    </a>
    )}
  </article>
)}