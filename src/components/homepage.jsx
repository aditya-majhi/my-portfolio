import React, { useState } from 'react'
import bgImg from '../assets/bg.jpg'
import { motion } from 'framer-motion'
import { ParallaxLayer } from '@react-spring/parallax'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons'
import { HashLink as Link } from 'react-router-hash-link'

const Homepage = (props) => {

  return (
    <>
      <ParallaxLayer
        className='w-[100vw] h-[100vh] relative'
        offset={0}
        id='main'
        style={{
          backgroundImage: `url(${bgImg})`,
          backgroundSize: 'cover'
        }}
      >
        <div className='text-white absolute flex flex-col mx-auto sm:mx-[8%] top-[50%] bottom-[50%]'>
          <motion.h1
            className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-merriweather tracking-wide'
            initial={{ x: '-100%' }}
            animate={{ x: 10 }}
            transition={{ duration: 0.4 }}
          >
            Hii, I am Aditya Majhi.
          </motion.h1>
          <motion.p
            className='text-[16px] sm:text-[20px] md:text-[22px] lg:text-[25px] font-roboto mt-2'
            initial={{ x: '-100%' }}
            animate={{ x: 10 }}
            transition={{ duration: 0.6 }}
          >
            Share me the Idea, and I will give you the Website.
          </motion.p>
          <div className='space-x-3 mt-8'>
            <motion.button
              className='px-3 py-1 bg-gradient-to-tr from-orange-700 to-orange-400 text-[#f7f3b5] rounded-[4px] font-roboto hover:from-orange-800 hover:to-orange-500'
              animate={{ x: 10 }}
              initial={{ x: '-120%' }}
              transition={{ duration: 0.6 }}
            >
              <Link to='#contacts'>Hire Me</Link>
            </motion.button>
            <motion.button
              className='px-3 py-1 bg-white text-black hover:bg-gray-200 font-semibold rounded-[4px] font-roboto'
              animate={{ x: 12 }}
              initial={{ x: '-130%' }}
              transition={{ duration: 0.4 }}
            >
              <Link to='#projects'>Projects</Link>
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} className='pl-2' />
            </motion.button>
          </div>
        </div>
      </ParallaxLayer>
    </>
  )
}

export default Homepage
