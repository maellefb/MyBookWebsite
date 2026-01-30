import "../StylingPages/KAMBA.css"

export function MyProjects2()
{
    return (
        <div>
            <div>
                <h1>My Projects </h1>
                <h2>Kamba - Kat And Mae's Big Adventure</h2>
                <div className={"PlainFrame"}>
                    <h3>What it is</h3>

                    <p>
                        Kamba otherwise know as Kat (my collaborator) And Mae(me)'s Big Adventure
                        Is our first game we have made together.
                        <br></br>
                        <em> We made the game in Godot, using GDscript.</em>
                        <br></br>
                        <b>The Summary:</b>
                        <br></br>
                        Me and Kat where just hanging out one day when suddenly my <em>kat</em> Marty steals our pizza and
                        runs into my computer to hide!!! WHAAAAA. We have to go into my computer and are transported into
                        magical realm and must catch Marty before he corrupts the whole computer. Fixing (killing) bugs along the
                        way. Kat equipped with her paintbrush and Mae with her dance will they be able to do it?
                    </p>

                </div>

                <div className={"SmallFrame"} id={"Frame1"}>
                    <h4>Kat</h4>
                </div>
                <div className={"SmallFrame"} id={"Frame2"}>
                    <h4>Her roles</h4>
                    <p>
                        Kat is in CompArts concordia,<br></br> co-designer, <br></br> co-programmer. <br></br>We use github to collaborate
                    </p>

                </div>

            </div>
            <div>
                <div className={"WindowFrame"} id={"WFrame1"}>
                    <h3>The coding aspect/ How the game works</h3>
                    <div className={"textDescriptions"}>
                        We chose to use state machines for both the pc and the bugs.
                        The gif shows what this code looks like in action.
                    </div>

                    <div className={"SnailImg"} id={"SnailState"}>

                    </div>

                </div>
                <div className={"WindowFrame"} id={"WFrame2"}>
                    <h3>The design aspect/ How the game looks</h3>
                    <div>
                        <div className={"textDescriptions"} >
                            <p >
                                I was responsible for all the "bugs" ↑ design, and we collaborated for the tileset and background
                            </p>
                        </div>
                        <div className={"SnailImg"} id={"Snail"}>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}
