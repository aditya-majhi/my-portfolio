import { Route, Routes } from "react-router-dom"
import Payments from "./components/payments"
import Mainpage from "./components/mainpage"
import About from "./components/about"


function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Mainpage />}/>
        <Route path="/payments" element={<Payments />}/>
      </Routes>
    </>
  )
}

export default App
