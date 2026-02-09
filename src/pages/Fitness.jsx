//import "./Appointment.css";
import Header from "../components/ui/Header";
import Navbar_Mobile from "../components/ui/Navbar-mobile";

function Fitness(){
    return (
        <div className="Fitness-Tracker">
            <Header title="Fitness Tracker"/>
            <div className="fitness-content">
            </div>
            <Navbar_Mobile />
        </div>
    )
}
export default Fitness;