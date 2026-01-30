import "../StylingPages/AboutMeStyle.css"

export function AboutMe()

{
    return (
        <div className='container'>
            <div className={"Page1"}>
                <h1>About The Author</h1>
                <div className={"Likes"} >
                    <h1>Likes</h1>

                    <div>
                        <div>
                             <p>Fantasy Books</p>
                             <p>Knitting</p>
                             <p>Playing Video Games</p>
                        </div>

                        <div>
                            <p>Rock Climbing</p>
                            <p>Making fun coding projects</p>
                        </div>
                    </div>

                </div>


                <div className={"Picture"} id={"Real"}></div>

                <div className={"FavoriteTools"}>
                    <p>Favorite tools</p>
                    <div className={"Logos"}>
                       <div className={"LogoContainer"}>
                           <div className={"Logo"} id={"UnrealEngine"}></div>
                           <p>Unreal <br></br>Engine</p>
                       </div>
                        <div className={"LogoContainer"}>
                            <div className={"Logo"} id={"Godot"}></div>
                            <p>Godot</p>
                        </div>   <div className={"LogoContainer"}>
                        <div className={"Logo"} id={"React"}></div>
                        <p>React</p>
                    </div>

                    </div>

                    <div className={"Logos"}>
                        <div className={"LogoContainer"} >
                            <div className={"Logo"}  id={"CiCd"}></div>
                            <p id={"CiCdText"}>Ci/Cd <br></br>Pipelines</p>
                        </div>   <div className={"LogoContainer"}>
                        <div className={"Logo"} id={"Pixquare"}></div>
                        <p>Pixquare</p>
                    </div>
                    </div>
                    <div></div>
                </div>
               </div>
            <div className={"Page2"}>



                <div className={"Picture"} id={"Pix"}></div>

                <div className={"Blurb"} >
                    <p className={"SpacingFirstLine"}>My name is Maelle, born in Montreal and raised in  </p>
                    <p className={"Spacing"}> Toronto making me fully billingual.</p>
                        <p className={"Spacing"}>I have always had an intrest in solving   </p>
                        <p className={"Spacing"}>puzzles and playing games. As i've grown as a </p>
                   <p className={"Spacing"}> person so has that intrest deverloped </p>
                    <p className={"Spacing"}>  into a love for anything software.  </p>
                    <p className={"Spacing"}>As the way I see it every software problem  </p>
                    <p  className={"Spacing"}> I come across is like a mini puzzle I have to solve</p>


                </div>
                <div className={"Experience"}>
                    <div className={"ExperienceContainer"}>
                    <div id={"Concordia"}>
                        <h1>Concordia</h1>
                        <h2>
                            Software Engineering
                        </h2>

                        <p>
                            At Concordia, the intersection of art and software engineering has shaped and inspired me                        </p>
                    </div>
                    <div id={"BNC"}>
                        <h1>BNC</h1>
                        <h2>Junior Back-End Dev</h2>
                        <p > Weather it be working on API's to fixing the ever
                        growing Jenkins Pipeline, I enjoyed every challenge thrown at me.</p>
                    </div>
                    <div id={"TBC"}>
                        <h1>To be continued...</h1>
                        <p>
                            Though my portfolio is still small, there is so much
                            I want to explore and have plans on exploring
                        </p>
                    </div>
                    </div>
                    <h1 id={"PPF"}>My Past, Present and Future</h1>
                </div>
                <div id={"Flags"}>
                    <div id={"Queb"}></div>
                    <div id={"France"}></div>
                </div>

            </div >
        </div>
    )
}
