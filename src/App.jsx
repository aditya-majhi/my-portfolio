import { Parallax } from "@react-spring/parallax"
import About from "./components/about"
import Homepage from "./components/homepage"
import Navbar from "./components/navbar"
import Projects from "./components/projects"
import Services from "./components/services"
import Contact from "./components/contact"
import { useState } from "react"


function App() {

  return (
    <>
      <Navbar />
      <Parallax 
        className="no-scrollbar scroll-smooth"
        pages={5}
      >
        <Homepage />
        <About />
        <Services />
        <Projects />
        <Contact />
      </Parallax>
    </>
  )
}

export default App
