import { Route, Routes } from "react-router-dom"
import Payments from "./components/payments"
import Mainpage from "./components/mainpage"


function App() {

  return (
    <>
      <Routes>
        <Route path="/my-portfolio" element={<Mainpage />}/>
        <Route path="/my-portfolio/payments" element={<Payments />}/>
      </Routes>
    </>
  )
}

export default App
