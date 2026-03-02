import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../services/supabaseClient";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import "./Details.css";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

const TIMEFRAMES = {
    D: { label: "Day", days: 1, format: (d) => `${d.getHours()}:00` },
    W: { label: "Week", days: 7, format: (d) => d.toLocaleDateString("en", { weekday: "short" }) },
    M: { label: "Month", days: 30, format: (d) => `${d.getDate()} ${d.toLocaleDateString("en", { month: "short" })}` },
    Y: { label: "Year", days: 365, format: (d) => d.toLocaleDateString("en", { month: "short" }) },
};

function Details() {
    const { state } = useLocation();
    const navigate = useNavigate();
    const stat = state?.stat;

    const [timeframe, setTimeframe] = useState("W");
    const [readings, setReadings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!stat) return;

        async function fetchReadings() {
            setLoading(true);
            const days = TIMEFRAMES[timeframe].days;
            const since = new Date();
            since.setDate(since.getDate() - days);

            const { data, error } = await supabase
                .from("biomarker_readings")
                .select("value, recorded_at")
                .eq("biomarker_type_id", stat.id)
                .gte("recorded_at", since.toISOString())
                .order("recorded_at", { ascending: true });

            if (!error) setReadings(data);
            setLoading(false);
        }

        fetchReadings();
    }, [timeframe, stat]);

    if (!stat) return <p>No stat selected.</p>;

    const labels = readings.map((r) =>
        TIMEFRAMES[timeframe].format(new Date(r.recorded_at))
    );
    const values = readings.map((r) => r.value);
    const min = Math.min(...values);
    const max = Math.max(...values);

    const chartData = {
        labels,
        datasets: [
            {
                data: values,
                backgroundColor: "#c44949",
                borderRadius: 6,
                borderSkipped: false,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
            x: {
                grid: { display: false },
                ticks: { color: "#888", font: { size: 11 } },
            },
            y: {
                position: "right",
                grid: { color: "#f0f0f0", drawBorder: false },
                ticks: { color: "#888", font: { size: 11 } },
            },
        },
    };

    // Get date range label
    const rangeStart = readings[0]
        ? new Date(readings[0].recorded_at).toLocaleDateString("en", { day: "numeric", month: "short" })
        : "";
    const rangeEnd = readings[readings.length - 1]
        ? new Date(readings[readings.length - 1].recorded_at).toLocaleDateString("en", { day: "numeric", month: "short", year: "numeric" })
        : "";

    return (
        <div className="details-page">
            {/* Header */}
            <div className="details-header">
                <button className="btn-back" onClick={() => navigate(-1)}>back</button>
                <h2>{stat.name}</h2>
                <button className="btn-add">+</button>
            </div>

            {/* Timeframe Buttons */}
            <div className="timeframe-buttons">
                {["D", "W", "M", "Y"].map((t) => (
                    <button
                        key={t}
                        onClick={() => setTimeframe(t)}
                        className={timeframe === t ? "active" : ""}
                    >
                        {t}
                    </button>
                ))}
            </div>

            {/* Range Info */}
            <div className="range-info">
                <p className="range-label">RANGE</p>
                <p className="range-values">
                    <span className="range-number">{min} - {max}</span>
                    <span className="range-unit"> {stat.unit}</span>
                </p>
                <p className="range-dates">{rangeStart} - {rangeEnd}</p>
            </div>

            {/* Chart */}
            <div className="chart-container">
                {loading ? (
                    <p>Loading...</p>
                ) : readings.length === 0 ? (
                    <p className="no-data">No readings for this period.</p>
                ) : (
                    <Bar data={chartData} options={chartOptions} />
                )}
            </div>
        </div>
    );
}

export default Details;