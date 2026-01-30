import {Link} from "react-router-dom";
import "../StylingPages/TOCP.css"

export function TableOfContents()
{
    return (
        <div className='container'>
            <div className={"Page1"}>
                <h1>Credits</h1>
                <p> This is a solo project made by Maëlle Fieffé-Bédard
                    <br/> <br/>
                    Made Using:
                    <br/>
                    IDE: Webstorm
                    <br/>
                    Framework: React
                    <br/>
                    PixelArt: Pixquare
                </p>
                <p>
                    The Goal of this Website is to show off my personality as well as past and future projects.
                    More then that since I have already done an intership in back-end developement I wanted to try my hand at
                    front-end and show that even though it is something that I have yet to do in a profesional setting it
                    is something that I am excited and willing to explore
                </p>


            </div>
            <div className={"Page2"}>

                <h1>Table of Contents</h1>
                <Link to="/AboutMe"  className={"ListOfContents"}>
                    <p className={"Section"}> About me</p></Link>

                <Link to="/MyProjects"  className={"ListOfContents"}>
                    <p className={"Section"}> My Projects</p></Link>
                <Link to="/MyProjects"  className={"ListOfContents"}>
                    <p className={"Section"}>Kat and Mae's Big Adventure</p></Link>

                <Link to="/MyProjects"  className={"ListOfContents"}>
                    <p className={"SubSection"}>ChatHaven</p></Link>
                <Link to="/MyProjects"  className={"ListOfContents"}>
                    <p className={"SubSection"}>FleaMarket</p></Link>
                <Link to="/MyProjects"  className={"ListOfContents"}>
                    <p className={"SubSection"}>Old Website</p></Link>

                <Link to="/AboutMe"  className={"ListOfContents"}>
                    <p className={"Section"}>Contact Me</p></Link>
            </div>

        </div>
    )
}
