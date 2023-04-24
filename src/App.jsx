import { Parallax } from "@react-spring/parallax"
import About from "./components/about"
import Homepage from "./components/homepage"
import Navbar from "./components/navbar"
import Projects from "./components/projects"
import Services from "./components/services"
import Contact from "./components/contact"
import { useState } from "react"
import Notification from "./components/notification"


function App() {

  const [send, setSend] = useState() ;

  const dataSend = (send) => {
    setSend(send) ;
  }

  return (
    <>
      {send && <Notification /> }
      <Navbar />
      <Parallax 
        className="no-scrollbar scroll-smooth"
        pages={5}
      >
        <Homepage />
        <About />
        <Services />
        <Projects />
        <Contact func={dataSend}/>
      </Parallax>
    </>
  )
}

export default App
