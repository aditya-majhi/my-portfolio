import React, { useState } from 'react'
import Homepage from './homepage'
import About from './about'
import Services from './services'
import Projects from './projects'
import Contact from './contact'
import { Parallax } from '@react-spring/parallax'
import Navbar from './navbar'
import Notification from './notification'

const Mainpage = () => {

    const [send, setSend] = useState() ;

    const dataSend = (send) => {
      setSend(send) ;
    }

    return (
        <>
            {send && <Notification />}
            <Navbar />
            <Parallax
                className="no-scrollbar scroll-smooth"
                pages={5}
            >
                <Homepage />
                <About />
                <Services />
                <Projects />
                <Contact func={dataSend} />
            </Parallax>
        </>
    )
}

export default Mainpage
