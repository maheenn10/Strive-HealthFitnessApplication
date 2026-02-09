//import "./Appointment.css";
import Header from "../components/ui/Header";
import Navbar_Mobile from "../components/ui/Navbar-mobile";

function Food(){
    return (
        <div className="Food">
            <Header title="Calorie Tracker"/>
            <div className="food-content">
            </div>
            <Navbar_Mobile />
        </div>
    )
}
export default Food;