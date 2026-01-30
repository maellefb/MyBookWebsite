import '../StylingPages/Basic.css'
import {useNavigate,useLocation,Link,Outlet} from "react-router-dom";



function OpenBookPageTemplate() {
    const navigate = useNavigate();
    const location = useLocation();

    const pages=["/","/TableOfContents","/AboutMe","/MyProjects","MyProjects2","/ContactMe"];

    // Find the index of the current page
    const currentIndex = pages.indexOf(location.pathname);

    // Navigate functions
    const goPrev = () => {
        const prevIndex = (currentIndex - 1 + pages.length) % pages.length;
        navigate(pages[prevIndex]);
    };

    const goNext = () => {
        const nextIndex = (currentIndex + 1) % pages.length;
        navigate(pages[nextIndex]);

    };

    return (
        <div className={"OpenBookPageTemplate"}>

            <div className={"OpenBook"}>
               <div className={"LinkTabs"}>
                   <a className={"Github"} href={"https://github.com/maellefb"}></a>
                    <a className={"Linkedin"} href={"https://www.linkedin.com/in/maelle-fieffe-bedard"}> </a>
               </div>

                <div className={"Content"}>
                   <main>
                       <Outlet />
                   </main>
                </div>
                <div className={"sideBar"}>
                    <Link to={"/TableOfContents"} className={"TabYellow"}><p>Table of <br/>contents</p></Link>
                    <Link to={"/AboutMe"} className={"TabRed"} ><p> about me</p></Link>
                    <Link to={"/MyProjects"} className={"TabGreen"}><p> my projects</p></Link>
                    <Link to={"/ContactMe"} className={"TabBlue"}> <p>contact me</p></Link>
                </div>
                <div className={"Arrows"}>
                <div className={"nextPageL"} onClick={goPrev} ></div>
                    <div className={`nextPageR ${currentIndex === pages.length - 1 ? "disabled" : ""}`} onClick={goNext}></div>

                </div>

                </div>

        </div>

    )
}
export default OpenBookPageTemplate;