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
import Navbar_Mobile from "../components/ui/Navbar-mobile";


ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

function getPeriodOffset(timeframe, latestDate) {
    const now = new Date();
    switch (timeframe) {
        case "D": {
            const diffMs = new Date(now.setHours(0,0,0,0)) - new Date(new Date(latestDate).setHours(0,0,0,0));
            return -Math.floor(diffMs / (1000 * 60 * 60 * 24));
        }
        case "W": {
            const nowWeek = new Date(now);
            nowWeek.setDate(now.getDate() - now.getDay());
            nowWeek.setHours(0,0,0,0);
            const latestWeek = new Date(latestDate);
            latestWeek.setDate(latestDate.getDate() - latestDate.getDay());
            latestWeek.setHours(0,0,0,0);
            return -Math.floor((nowWeek - latestWeek) / (1000 * 60 * 60 * 24 * 7));
        }
        case "M":
            return -((now.getFullYear() - latestDate.getFullYear()) * 12 + (now.getMonth() - latestDate.getMonth()));
        case "Y":
            return -(now.getFullYear() - latestDate.getFullYear());
        default: return 0;
    }
}

function getPeriodRange(timeframe, offset) {
    const now = new Date();
    let start, end;
    

    switch (timeframe) {
        case "D": {
            start = new Date(now);
            start.setDate(now.getDate() + offset);
            start.setHours(0, 0, 0, 0);
            end = new Date(start);
            end.setHours(23, 59, 59, 999);
            break;
        }
        case "W": {
            const day = now.getDay();
            start = new Date(now);
            start.setDate(now.getDate() - day + offset * 7);
            start.setHours(0,0,0,0);
            end = new Date(start);
            end.setDate(start.getDate() + 6);
            end.setHours(23, 59, 59, 999);
            break;
        }
        case "M": {
            start = new Date(now.getFullYear(), now.getMonth() + offset, 1);
            end = new Date(now.getFullYear(), now.getMonth() + offset + 1, 0);
            break;
        }
        case "Y": {
            start = new Date(now.getFullYear() + offset, 0, 1);
            end = new Date(now.getFullYear() + offset, 11, 31);
            break;
        }
    }

    return { start, end };
}

function groupReadings(readings, timeframe) {

    const LABELS = {
        D: Array.from({ length: 24 }, (_, i) => `${i}:00-${i + 1}:00`),
        W: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        M: Array.from({ length: 31 }, (_, i) => `${i + 1}`),
        Y: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    };

    const labels = LABELS[timeframe];
    const buckets = Array.from({ length: labels.length }, () => []);

    readings.forEach((r) => {
        const date = new Date(r.recorded_at);

        let index;
    
        switch (timeframe) {
            case "D":
                index = date.getHours();
                break;
            case "W":
                index = date.getDay();
                break;
            case "M":
                index = date.getDate()-1;
                break;
            case "Y":
                index = date.getMonth();
                break;
        }   

        if (index >= 0 && index < buckets.length)
            buckets[index].push(r.value);
    });

    const values = buckets.map((b) => {
        if (b.length === 0) 
            return [0,0];
        return [Math.round(Math.min(...b)), Math.round(Math.max(...b))];
    });

    return { labels, values };
}

function Details() {
    const { state } = useLocation();
    const navigate = useNavigate();
    const stat = state?.stat;
    const [periodOffset, setPeriodOffset] = useState(0);
    const [timeframe, setTimeframe] = useState("W"); // Loads at week when going into details page
    const [readings, setReadings] = useState([]);
    const [loading, setLoading] = useState(true);
    const { start } = getPeriodRange(timeframe, periodOffset-1);
    const [earliestDate, setEarliestDate] = useState(null); //Sets earliest date data is available
    const [latestDate, setLatestDate] = useState(null); //Sets most recent date data is available
    const disableBack = earliestDate ? start < earliestDate : false;
    
    useEffect(() => {
        if (!stat) return;
        async function fetchRange() {
            const { data: earliest } = await supabase
                .from("biomarker_readings")
                .select("recorded_at")
                .eq("biomarker_type_id", Number(stat.id))
                .order("recorded_at", { ascending: true })
                .limit(1);

            const { data: latest } = await supabase
            .from("biomarker_readings")
            .select("recorded_at")
            .eq("biomarker_type_id", Number(stat.id))
            .order("recorded_at", { ascending: false })
            .limit(1);

            if (earliest?.length)
                setEarliestDate(new Date(earliest[0].recorded_at));

            if (latest?.length) {
                const latestDateLocal = new Date(latest[0].recorded_at);
                setLatestDate(latestDateLocal); 
                setPeriodOffset(getPeriodOffset(timeframe, latestDate));
            }
        }
        fetchRange();
    }, [stat]);

    useEffect(() => {
        if (!stat) return;

        async function fetchReadings() {
            setLoading(true);

            const { start, end } = getPeriodRange(timeframe, periodOffset);
            const { data, error } = await supabase
                .from("biomarker_readings")
                .select("value, recorded_at")
                .eq("biomarker_type_id", Number(stat.id))
                .gte("recorded_at", start.toISOString())
                .lte("recorded_at", end.toISOString())
                .order("recorded_at", { ascending: true });

            if (!error) {
                setReadings(data);
                if (data.length > 0 && !earliestDate)
                    setEarliestDate(new Date(data[0].recorded_at));
            }
            setLoading(false);
        }
        fetchReadings();
    }, [timeframe, stat, periodOffset]);

    if (!stat) return <p>No stat selected.</p>;

    const { labels, values } = groupReadings(readings, timeframe);

    const OverallMin = values.map(v => v[0]).filter(v => v !== 0);
    const OverallMax = values.map(v => v[1]).filter(v => v !== 0);
    const minReading = OverallMin.length ? Math.min(...OverallMin) : 0;
    const maxReading = OverallMax.length ? Math.max(...OverallMax) : 0;
    
    const chartData = {
        labels,
        datasets: [
            {
                data: values,
                backgroundColor: "#c44949",
                borderRadius: 6,
                borderSkipped: false,
                spanGaps: false,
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
                min: Math.max(0, minReading - 10), //min can't go to negative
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
        <div>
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
                            onClick={() => { setTimeframe(t); setPeriodOffset(0); }}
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
                        <span className="range-number">{minReading} - {maxReading}</span>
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

                {/* Period Buttons */}
                <div className="period-controls">
                    <button className="periodButton" onClick={() => setPeriodOffset(periodOffset - 1)} disabled={disableBack}>←</button>
                    <button className="periodButton" onClick={() => setPeriodOffset(periodOffset + 1)} disabled={periodOffset >= 0}>→</button>
                </div>
            </div>
            <Navbar_Mobile />
        </div>
    );
}

export default Details;