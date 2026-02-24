import { useState, useEffect } from "react";
import { supabase } from "../services/supabaseClient";
import Header from "../components/ui/Header";
import Navbar_Mobile from "../components/ui/Navbar-mobile";
import Stat_card from "../components/Stat-card";

function Dashboard() {
    /*const stats = [
        {
            id: 1,
            name: "Heart Rate",
            unit: "BPM",
            measurement: "107",
            icon: "fa-solid fa-heart",
            chartUrl: null, // replace with your chart image path
        },
        {
            id: 2,
            name: "Blood Pressure",
            unit: "mmHg",
            measurement: "120/80",
            icon: "fa-solid fa-heart",
            chartUrl: null,
        },
        {
            id: 3,
            name: "Steps Taken",
            unit: "Steps",
            measurement: "12000",
            ,
            chartUrl: null,
        },
    ];*/
    const [stats, setStats] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchStats() {
            const { data, error } = await supabase
                .from("biomarker_types")
                .select(`*,biomarker_readings (value,recorded_at)`)
                .eq("show", true)
                .order("id");

            if (error) setError(error.message);
            else setStats(data);

            setLoading(false);
        }

        fetchStats();
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <div className="Dashboard">
            <Header title="Summary" />
            <div className="Summary-BiomarkerWidgets">
                {stats.map((stat) => (
                    <Stat_card stat={stat} key={stat.id} />
                ))}
            </div>
            <Navbar_Mobile />
        </div>
    );
}

export default Dashboard;