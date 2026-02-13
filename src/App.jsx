import {Routes, Route} from "react-router-dom"
import Introduction from './pages/Auth/Welcome'
import Register from "./pages/Auth/Register";
import Login from "./pages/Auth/Login";
import Appointment from "./pages/Appointment";
import Dashboard from "./pages/Dashboard";
import Friends from "./pages/Friends";
import Fitness from "./pages/Fitness";
import Food from "./pages/Food";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";
import Details from "./pages/Details"

function App() {
  return (
    <main className="main-content">
      <Routes>
        <Route path="/" element={<Introduction />}/>
        <Route path="/register" element={<Register />}/>
        <Route path="/login" element={<Login />}/>
        <Route path="/appointment" element={<Appointment />}/>
        <Route path="/dashboard" element={<Dashboard />}/>
        <Route path="/friends" element={<Friends />}/>
        <Route path="/fitness" element={<Fitness />}/>
        <Route path="/food" element={<Food />}/>
        <Route path="/settings" element={<Settings />}/>
        <Route path="/profile" element={<Profile />}/>
        <Route path="/stat-detail" element={<Details />}/>

      </Routes>
    </main>
  )
}

export default App
