//import "./Appointment.css";
import Header from "../components/ui/Header";
import Navbar_Mobile from "../components/ui/Navbar-mobile";
import Stat_card from "../components/Stat-card";

function Dashboard(){
    const stats = [
        {id: 1, name: "Heart Rate", unit: "BPM", measurement: "90", url:"fa-solid fa-heart"},
        {id: 2, name: "Blood Pressure", unit: "mmHg", measurement: "120/80"},
        {id: 3, name: "Calories Burnt", unit: "KCal", measurement: "1240"},
    ]

    return (
        <div className="Dashboard">
            <Header title="Summary"/>
            <div className="Summary-BiomarkerWidgets">
                {stats.map((stat) => (
                    <Stat_card stat={stat} key={stat.id} />
            ))}
            </div>
            <Navbar_Mobile />
        </div>
    )
}
export default Dashboard;