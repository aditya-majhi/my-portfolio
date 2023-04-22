import { ParallaxLayer } from '@react-spring/parallax'
import React, { useEffect, useRef, useState } from 'react'
import cardAPI from '../API/CardAPI'
import { MdArrowBackIos, MdArrowForwardIos } from 'react-icons/md'
import { BsBoxArrowUpRight, BsFillCircleFill } from 'react-icons/bs'
import { IoIosArrowDroprightCircle, IoIosArrowDropleftCircle, IoLogoGithub } from 'react-icons/io'
import { useAnimation, useInView, motion } from 'framer-motion'

const Projects = () => {

  // Animation Constants
  const ref = useRef(null) ;
  const boxRef = useRef(null) ;
  const isInView = useInView(ref, {amount: 0.3, once: true}) ;
  const boxInView = useInView(boxRef, {amount: .5}) ;
  const animateH1 = useAnimation() ;
  const animateIcons = useAnimation() ;
  const animateSerial = useAnimation() ;
  const animateDesc = useAnimation() ;
  const animateBox = useAnimation() ;
  const animateButton = useAnimation() ;

  useEffect(() => {
    if(isInView){
      animateH1.start({
        opacity: 1,
        transition: {
          duration: 0.7
        }
      })
      animateBox.start({
        x: 0,
        transition: {
          duration: 0.4
        }
      })
      animateButton.start({
        opacity: 1,
        transition: {
          duration: 0.5
        }
      })
    }
    if(!isInView){
      animateH1.start({
        opacity: 0
      })
      animateBox.start({
        x: '-100vw'
      })
      animateButton.start({
        opacity: 0
      })
    }
  }, [isInView]) ;

  useEffect(() => {
    if(boxInView){
      animateIcons.start({
        x: 0,
        transition: {
          duration: 0.3
        }
      })
      animateDesc.start({
        opacity: 1,
        transition:{
          duration: 0.5
        }
      })
      animateSerial.start({
        opacity: 1,
        transition: {
          duration: 0.4
        }
      })
    }
    if(!boxInView){
      animateIcons.start({
        x: '-100vw'
      })
      animateDesc.start({
        opacity: 0
      })
      animateSerial.start({
        opacity: 0
      })
    }
  }, [boxInView])

  const [imgNum, setImgNum] = useState(0);
  const [projectNum, setProjectNum] = useState(0);
  const [laptopVer, setLaptopVer] = useState(true);

  function handleNext() {
    if (imgNum == (cardAPI[projectNum].lap_images.length - 1)) {
      setImgNum(0);
    }
    else {
      setImgNum((prevVal) => {
        return prevVal + 1
      });
    }
  }

  function handlePrev() {
    if (imgNum == 0) {
      setImgNum(cardAPI[projectNum].lap_images.length - 1);
    }
    else {
      setImgNum((prevVal) => {
        return prevVal - 1
      });
    }
  }

  function handleProjectNext() {
    if (projectNum == (cardAPI.length - 1)) {
      setProjectNum(0);
    }
    else {
      setProjectNum((prevVal) => {
        return prevVal + 1
      });
    }
  }

  function handleProjectPrev() {
    if (projectNum == 0) {
      setProjectNum(3);
    }
    else {
      setProjectNum((prevVal) => {
        return prevVal - 1
      });
    }
  }

  useEffect(() => {
    setImgNum(0) ;
  }, [projectNum])

  return (
    <ParallaxLayer
      className='w-[100vw] h-[100vh]'
      offset={3}
      id='projects'
    >
      <motion.h1 
      className='mt-[4%] text-2xl sm:text-4xl ml-[4%] font-bold font-merriweather text-[#09082E]'
      animate={animateH1}
      >
        My Projects
      </motion.h1>
      <div className="flex flex-col h-[98%] w-full items-center" ref={ref}>
        <div className='flex w-[90%] h-[90%] md:h-[80%] justify-center items-center space-x-3'>
          <motion.button 
            className='text-[20px]' 
            onClick={handleProjectPrev}
            animate={animateButton}
          >
            <IoIosArrowDropleftCircle />
          </motion.button>
          <motion.div 
            className="flex flex-col rounded-lg h-[90%] md:h-[80%] py-4 shadow-xl md:flex-row items-center justify-center my-auto"
            animate={animateBox}
            ref={boxRef}
          >
            <div className='md:w-[50%] flex flex-col justify-between items-center relative h-[90%]'>
              <div className='flex flex-col justify-between h-[90%] w-full'>
                {
                  laptopVer ? <img className="w-3/4 rounded-md mx-auto shadow-lg"
                  src={cardAPI[projectNum].lap_images[imgNum]} alt="" /> :
                  <img className='w-2/5 md:w-1/4 rounded-md mx-auto shadow-lg' src={cardAPI[projectNum].phn_images[imgNum]}/>
                }
                <button className='text-white text-[10px] bg-gray-500 rounded-full w-fit px-3 py-0.5 ml-3' onClick={() => { setLaptopVer(!laptopVer) }}>{laptopVer ? 'Laptop View' : 'Mobile View'}</button>
              </div>

              <div className='flex space-x-5 justify-around'>
                <MdArrowBackIos onClick={handlePrev} />
                <div className='flex space-x-5 my-auto'>
                  {
                    cardAPI[projectNum].lap_images.map((items, index) => {
                      return (
                        <BsFillCircleFill key={index} className='text-xs' style={{ color: `${imgNum == index ? '#09082E' : 'gray'}` }} />
                      )
                    })
                  }
                </div>
                <MdArrowForwardIos onClick={handleNext} />
              </div>
            </div>


            <div className="flex flex-col justify-start md:w-[50%] p-5 md:p-10">
              <motion.h5 
                className="mb-2 text-lg font-bold md:text-xl text-center font-merriweather text-[#09082E]"
                animate={animateDesc}
              >
                {cardAPI[projectNum].title}
              </motion.h5>
              <motion.p 
                className="mb-4 text-sm md:text-base font-roboto font-semibold text-gray-600"
                animate={animateDesc}
              >
                {cardAPI[projectNum].about}
              </motion.p>

              <div className='flex w-full justify-between'>
                <div className='flex flex-col items-start w-[50%] rounded-md space-y-4'>
                  <div className='font-bold text-[#09082E] font-rubik'>
                    Tools
                  </div>

                  <motion.div 
                    className='flex justify-around space-x-2 md:space-x-4'
                    animate={animateIcons}
                  >
                    {
                      cardAPI[projectNum].logos.map((logo) => {
                        return (
                          <>
                            {logo}
                          </>
                        )
                      })
                    }
                  </motion.div>
                </div>

                <div className='flex flex-col justify-center items-center w-[50%] space-y-4 rounded-md'>
                  <div className='mx-auto text-center font-bold font-rubik text-[#09082E]'>
                    Links
                  </div>

                  <motion.div 
                    className='flex justify-center space-x-2 md:space-x-4 items-center'
                    animate={animateIcons}
                  >
                    <a className='flex justify-center items-center' rel='noopener' target='_blank' href={cardAPI[projectNum].githubLink}><IoLogoGithub className='md:text-2xl text-gray-600 hover:text-gray-700' /></a>
                    <a className='flex justify-center items-center' rel='noopener' target='_blank' href={cardAPI[projectNum].link}><BsBoxArrowUpRight className='font-bold text-gray-600 md:text-xl hover:text-gray-700' /></a>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.button 
            className='text-[20px]' onClick={handleProjectNext}
            animate={animateButton}
          >
            <IoIosArrowDroprightCircle />
          </motion.button>
        </div>
        <motion.h2 
          className='font-bold text-gray-700 font-merriweather text-lg'
          animate={animateSerial}
        >
          {projectNum + 1} out of {cardAPI.length}
        </motion.h2>
      </div>
    </ParallaxLayer>
  )
}

export default Projects