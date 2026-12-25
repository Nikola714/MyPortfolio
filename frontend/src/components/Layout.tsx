import { Link, Outlet } from "react-router-dom";

export function Layout(){
    return(
        <>
            <header>
                <nav id='navbar'>
                    <Link to="/">Home</Link>
                    <Link to="/web-development">Web Development</Link>
                    <Link to="/3d">3D</Link>
                    <Link to="/graphic-design">Graphic Design</Link>
                    <Link to="/other">Other</Link>
                    <Link to="/about">My picture - About me</Link> {/*my picture with link to component/page with note about me */}
                </nav>
            </header>

            {/* A place where all the components are sent and rendered */}
            <main>
                <Outlet/>
            </main>
        </>
    )
}