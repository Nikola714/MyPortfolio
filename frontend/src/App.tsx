
import './App.css'

function App() {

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

      <section id="graphicDesign">
          <article className="project-card">
            <h3>Grafikk laget for artikkel om kreft</h3>
            <img className='prosjectImg' src="../graphicDesign/kreft1.png" alt="Skjermbilde av prosjektet" />
            <p>En kort beskrivelse av hva prosjektet gjør.</p>

            <a href="https://din-prosjektadresse.no"  target="_blank"  rel="noopener noreferrer"> Se prosjektet</a>
          </article>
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
