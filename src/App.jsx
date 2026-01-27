import {Routes, Route} from "react-router-dom"
import Introduction from './pages/Welcome'
import Register from "./pages/Register";
import Login from "./pages/Login"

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
