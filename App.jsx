import './StylingPages/FirtsPage.css'
import {HashRouter as Router, Routes, Route} from "react-router-dom";
import Home from './Home.jsx'
import {AboutMe} from './Pages/AboutMe.jsx'
import {TableOfContents} from './Pages/TableOfContents.jsx'
import {MyProjects} from './Pages/MyProjects.jsx'
import {ContactMe} from './Pages/ContactMe.jsx'
import {MyProjects2} from './Pages/MyProjects2.jsx'

import OpenBookPageTemplate from "./Components/OpenBookPageTemplate.jsx";

function App() {
    return (
        <Router>
            <Routes>
               <Route element={<OpenBookPageTemplate/>}>

                    <Route path={"/TableOfContents"} element={<TableOfContents/>}/>
                    <Route path={"/MyProjects"} element={<MyProjects/>}/>
                   <Route path={"/MyProjects2"} element={<MyProjects2/>}/>
                   <Route path={"/ContactMe"} element={<ContactMe/>}/>
                   <Route path={"/AboutMe"} element={<AboutMe/>}/>
               </Route>
                <Route path = "/" element={<Home/>}/>

            </Routes>
        </Router>
    )
}

export default App
