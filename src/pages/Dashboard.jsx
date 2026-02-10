//import "./Appointment.css";
import Header from "../components/ui/Header";
import Navbar_Mobile from "../components/ui/Navbar-mobile";

function Dashboard(){
    return (
        <div className="Dashboard">
            <Header title="Summary"/>
            <div className="Summary-BiomarkerWidgets">
            </div>
            <Navbar_Mobile />
        </div>
    )
}
export default Dashboard;