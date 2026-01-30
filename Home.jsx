import './StylingPages/FirtsPage.css'
import './StylingPages/Basic.css'
import {Link} from 'react-router-dom';


function Home() {
    return (
       <div className={"firstPage"}>

           <div className={"bookWrapper"}>
           <div className={"bookCover"}>
                <div className={"bookTitle"}><h1>Maelle's Book</h1></div>
                <div className={"nextPageR"} ></div>
          </div>
           <div className={"sideBar"}>
                <div className={"TabRed"}></div>
                <div className={"TabGreen"}></div>
                <div className={"TabBlue"}></div>

           </div>
               <div className={"FirstPageArrow"}>
              <Link to={"/TableOfContents"}  >  <div className={"FirstPageRArrow"}></div> </Link>
               </div>
           </div>
      </div>

    )
}
export default Home;