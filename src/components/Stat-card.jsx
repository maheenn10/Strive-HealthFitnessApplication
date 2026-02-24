import { useNavigate } from "react-router-dom";
import "./Stat-card.css";

function Stat_card({ stat }) {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate("/stat-detail", { state: { stat } });
    };

    const latestReading = stat.biomarker_readings
    ?.sort((a, b) => new Date(b.recorded_at) - new Date(a.recorded_at))[0];

    const measurement = latestReading?.value ?? "No data";

    return (
        <div className="stat-card" onClick={handleClick}>
            <div className="left">
                <div className="top-left">
                    {stat.icon && <i className={stat.icon} style={{ color: "#c44949" }}></i>}
                    <h3 className="name">{stat.name}</h3>
                </div>
                <div className="bottom-left">
                    <h2 className="measurement">{measurement}</h2>
                    <h4 className="unit">{stat.unit}</h4>
                </div>
            </div>
            <div className="right">
                {stat.chartUrl ? (
                    <img src={stat.chartUrl} alt={`${stat.name} chart`} />
                ) : null}
            </div>
        </div>
    );
}

export default Stat_card;