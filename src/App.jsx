import {Routes, Route} from "react-router-dom"
import Introduction from './pages/Auth/Welcome'
import Register from "./pages/Auth/Register";
import Login from "./pages/Auth/Login"

function App() {
  return (
    <main className="main-content">
      <Routes>
        <Route path="/" element={<Introduction />}/>
        <Route path="/register" element={<Register />}/>
        <Route path="/login" element={<Login />}/>
      </Routes>
    </main>
  )
}

export default App
