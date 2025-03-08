import React, { useState } from "react";
import Homepage from "./homepage";
import About from "./about.jsx";
import Services from "./services";
import Projects from "./projects";
import Contact from "./contact";
import { Parallax } from "@react-spring/parallax";
import Navbar from "./navbar";

const Mainpage = () => {
  return (
    <>
      <Navbar />
      <Parallax className="no-scrollbar scroll-smooth" pages={5}>
        <Homepage />
        <About />
        <Services />
        <Projects />
        <Contact />
      </Parallax>
    </>
  );
};

export default Mainpage;
