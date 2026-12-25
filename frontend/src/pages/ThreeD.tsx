import { ProjectCard } from "../components/ProjectCard";
import { projects } from "../data/projects";

export function ThreeD(){ 
    //make variabel witch i can use to show projects
    //variabel go to the projects file with data and filter them
    const threeProjects = projects.filter(
        //take just projects with 3d as a category
        (project) => project.category === "3d"
    )

    return(
        <>
            <section>
            <h1>3D</h1>
                <div className="project-grid">
                    {/* variable goes through all the projects in the list */}
                    {threeProjects.map((project) => (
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
