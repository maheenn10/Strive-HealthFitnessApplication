import "./Appointment.css";
import Header from "../components/ui/Header";
import Navbar_Mobile from "../components/ui/Navbar-mobile";


function Appointment(){
    return (
        <div className="Appointment">
            <Header title="Appointments"/>
            <div className="appointment-content">
            </div>
            <Navbar_Mobile />
        </div>
    )
}
export default Appointment;