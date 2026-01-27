import {Routes, Route} from "react-router-dom"
import Introduction from './pages/Welcome'
import Register from "./pages/Register";

function App() {
  return (
    <main className="main-content">
      <Routes>
        <Route path="/" element={<Introduction />}/>
        <Route path="/register" element={<Register />}/>
      </Routes>
    </main>
  )
}

export default App
