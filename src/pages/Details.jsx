import { useState } from "react"

function Details(stat) {
    const [timeframe, setTimeframe] = useState("D");

    const graphs = {
        D: "../assets/image.png",
        W: "../assets/image.png",
        M: "../assets/image.png",
        Y: "../assets/image.png",
    };

    return (
        <div>
            <div className="timeframe-buttons">
                {["D","W","M","Y"].map((time)=>(
                    <button
                        key={time}
                        onClick={()=>setTimeframe(time)}
                        className={timeframe === time ? "active" : ""}
                    >
                        {time}
                    </button>
                ))}
            </div>
            <div className="graph-container">
                <img src={graphs[timeframe]} alt={timeframe} />
            </div>
        </div>
    )
}

export default Details;