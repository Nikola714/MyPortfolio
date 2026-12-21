
import './App.css'

function App() {
  

  const projects = [
    {
      title: "My web",
      description: "Web....",
      image: "../img/graphicDesign/cancer1.png",
      category: "webDevelopment",
      url: "https://www.google.no/index.html",
    },
    {
      title: "My 3D",
      description: "3D",
      image: "../img/graphicDesign/cancer1.png",
      category: "3d",
      url: "https://www.google.no/index.html",
    },        
    {
      title: "Graphics created for an article about cancer",
      description: "A brief description of what the project does.",
      image: "../img/graphicDesign/cancer1.png",
      category: "graphicDesign",
      url: "https://www.google.no/index.html",
    },  
    {
      title: "App paper prototype",
      description: "Paper prototype for digital support for reminders and structure in the daily lives of elderly people.",
      image: "../img/graphicDesign/app-paper-prototype-1.jpg",
      video: "../video/app-paper-prototype.mp4",
      category: "other",
      url: "https://www.google.no/index.html",
    },

];



  return (
    <>
    <header>
      <nav id='navbar'>
        <a href="#home">Home</a>
        <a href="#webDevelopment">Web Development</a>
        <a href="#3d">3D</a>
        <a href="#graphicDesign">Graphic Design</a>
        <a href="#other">Other</a>
        <a href="#about">My picture - About me</a> {/*my picture with link to component/page with note about me */}
      </nav>
    </header>
      <section id='home' className="hero">
        <h1>Weclome to my portfolio</h1>
        <div>Animation</div>
        <p>Hi. Welcome to my portfolfio. I will show you what i have made. </p>
        <div>My Img
          <p>Click on the image to see information about me</p>
        </div>
          <h3>Look at navbar to see my procjets (All or relevant projects for you)</h3>
        {/* <h3><a href='#navbar'>Look at navbar to see my procjets (All or relevant projects for you)</a></h3> */}
      </section>


      <section id="webDevelopment">
          {projects.filter((project) => project.category === "webDevelopment").map((project) =>  (
            //Aricle
            <article className="project-card" key={project.title}>

              {/* Project image */}
              <img src={project.image} alt={project.title} />

              {/* If test to check and shows Project viedo */}
              {project.video && (
                <video  src={project.video} controls />
              )}

              {/* Project title */}
              <h3>{project.title}</h3>

              {/* Project description */}
              <p>{project.description}</p>

              {/* URL to prosject */}
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open project
                </a>
              )}
              
            </article>
          ))}

      </section>

      <section id="3d">
          {projects.filter((project) => project.category === "3d").map((project) =>  (
            //Aricle
            <article className="project-card" key={project.title}>

              {/* Project image */}
              <img src={project.image} alt={project.title} />

              {/* If test to check and shows Project viedo */}
              {project.video && (
                <video  src={project.video} controls />
              )}

              {/* Project title */}
              <h3>{project.title}</h3>

              {/* Project description */}
              <p>{project.description}</p>

              {/* URL to prosject */}
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open project
                </a>
              )}
            </article>
          ))}

      </section>


      <section id="graphicDesign">
          {projects.filter((project) => project.category === "graphicDesign").map((project) =>  (
            //Aricle
            <article className="project-card" key={project.title}>

              {/* Project image */}
              <img src={project.image} alt={project.title} />

              {/* If test to check and shows Project viedo */}
              {project.video && (
                <video  src={project.video} controls />
              )}

              {/* Project title */}
              <h3>{project.title}</h3>

              {/* Project description */}
              <p>{project.description}</p>

              {/* URL to prosject */}
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open project
                </a>
              )}
            </article>
          ))}

      </section>


      <section id="other">
          {projects.filter((project) => project.category === "other").map((project) =>  (
            //Aricle
            <article className="project-card" key={project.title}>

              {/* Project image */}
              <img src={project.image} alt={project.title} />

              {/* If test to check and shows Project viedo */}
              {project.video && (
                <video  src={project.video} controls />
              )}

              {/* Project title */}
              <h3>{project.title}</h3>

              {/* Project description */}
              <p>{project.description}</p>

              {/* URL to prosject */}
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open project
                </a>
              )}
            </article>
          ))}

      </section>



      <section id="about">
        <h2>Om meg</h2>
        {/* <h2><a href="#about">Om meg</a></h2> */}
        <p>Skriv en kort introduksjon om deg selv og hva du liker å lage.</p>
      </section>

      <footer>
        <a href="mailto:din.epost@example.com">Kontakt meg</a>
      </footer>

      
    </>
  )
}

export default App
