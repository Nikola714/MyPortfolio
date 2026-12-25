import { ProjectCard } from "../components/ProjectCard";
import { projects } from "../data/projects";

export function GraphicDesign(){ 
    //make variabel witch i can use to show projects
    //variabel go to the projects file with data and filter them
    const graphicDesignProjects = projects.filter(
        //take just projects with graphicDesign as a category
        (project) => project.category === "graphicDesign"
    )

    return(
        <>
            <section>
            <h1>Graphic Design</h1>
                <div className="project-grid">
                    {/* variable goes through all the projects in the list */}
                    {graphicDesignProjects.map((project) => (
                        //<ProjectCard/>  = displays the card component 
                        //project={project} =  passes the entire project in as a `project` prop
                        // key = helps React distinguish the cards from one another
                        <ProjectCard key={project.title} project={project} />
                    ))}
                </div>
            </section>
        </>
    )
}
