import { ParallaxLayer } from '@react-spring/parallax'
import React, { useEffect, useRef } from 'react'
import BgCard1 from '../assets/circle.png'
import BgCard2 from '../assets/blob.png'
import { AiOutlineCheckCircle } from 'react-icons/ai'
import { useInView, useAnimation, motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const Services = () => {

  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.4, once: true });
  const animateH1 = useAnimation();
  const animateSection = useAnimation();

  useEffect(() => {
    if (isInView) {
      animateH1.start({
        opacity: 1,
        transition: {
          duration: 1
        }
      })
      animateSection.start({
        x: 0,
        transition: {
          duration: 0.4,
          bounce: 2
        }
      })
    }

    if (!isInView) {
      animateH1.start({
        opacity: 0
      })
      animateSection.start({
        x: '-100vw'
      })
    }
  }, [isInView]);

  return (
    <ParallaxLayer
      className='bg-[#09082E] w-[100vw] h-[100vh]'
      offset={2}
    >
      <div className='text-white flex flex-col space-y-6 justify-center w-full h-full' ref={ref} id='services'>
        <motion.h1
          className='mt-4 text-2xl md:text-4xl font-bold font-merriweather w-[90%] sm:w-[95%] mx-auto'
          animate={animateH1}
        >
          My Awesome Services
        </motion.h1>

        <motion.section
          className='items-center w-full flex flex-wrap top-1/2 bottom-1/2 justify-center'
          animate={animateSection}
        >
          <div className='flex flex-col items-center shadow-lg shadow-gray-700 w-[275px] sm:w-[315px] lg:w-[350px] h-[200px] sm:h-[210px] rounded-md text-black mx-4 lg:mx-auto my-3' style={{ backgroundImage: `url(${BgCard1})`, backgroundSize: 'cover' }}>
            <h3 className='text-center mt-2 font-semibold sm:text-xl font-rubik tracking-wide'>Web Development</h3>
            <h5 className='font-roboto text-center text-sm sm:text-base'>Single Page Website</h5>
            <hr className='w-[80%] blur-[2px] h-[1px] mx-auto mt-3 border border-black' />
            <div className='flex items-center w-[80%] mx-auto justify-start mt-4 space-x-2'>
              <AiOutlineCheckCircle />
              <p className='font-roboto text-xs sm:text-sm'>Delivered within 10-15 Days</p>
            </div>
            <div className='flex items-center w-[80%] mx-auto justify-start mt-1 space-x-2'>
              <AiOutlineCheckCircle />
              <p className='font-roboto text-xs sm:text-sm'>Full range of Design & Customization</p>
            </div>
            <div className='flex items-center w-[80%] mx-auto justify-start mt-1 space-x-2'>
              <AiOutlineCheckCircle />
              <p className='font-roboto text-xs sm:text-sm'>Elaborating Ideas in Discussion</p>
            </div>
            <div className='flex items-center w-[80%] mx-auto justify-start mt-1 space-x-2'>
              <AiOutlineCheckCircle />
              <p className='font-roboto text-xs sm:text-sm'>Reasonable & flexible price for clients</p>
            </div>
          </div>

          <div className='shadow-lg shadow-gray-700 w-[275px] sm:w-[315px] lg:w-[350px] h-[200px] sm:h-[210px] rounded-md text-black mx-4 lg:mx-auto my-3' style={{ backgroundImage: `url(${BgCard2})`, backgroundSize: 'cover' }}>
            <h3 className='text-center mt-2 font-semibold sm:text-xl font-rubik tracking-wide'>Web Development</h3>
            <h5 className='font-roboto text-center text-sm sm:text-base'>Multi Page Website</h5>
            <hr className='w-[80%] blur-[2px] h-[1px] mx-auto mt-3 border border-black' />
            <div className='flex items-center w-[80%] mx-auto justify-start mt-4 space-x-2'>
              <AiOutlineCheckCircle />
              <p className='font-roboto text-xs sm:text-sm'>Delivered within 1 month</p>
            </div>
            <div className='flex items-center w-[80%] mx-auto justify-start mt-1 space-x-2'>
              <AiOutlineCheckCircle />
              <p className='font-roboto text-xs sm:text-sm'>Full range of Design & Customiozation</p>
            </div>
            <div className='flex items-center w-[80%] mx-auto justify-start mt-1 space-x-2'>
              <AiOutlineCheckCircle />
              <p className='font-roboto text-xs sm:text-sm'>Elaborating Ideas in Discussion</p>
            </div>
            <div className='flex items-center w-[80%] mx-auto justify-start mt-1 space-x-2'>
              <AiOutlineCheckCircle />
              <p className='font-roboto text-xs sm:text-sm'>Reasonable & flexible price for clients</p>
            </div>
          </div>
        </motion.section>
        <motion.div 
          className='shadow-md w-[275px] sm:w-[315px] lg:w-[350px] h-[100px] sm:h-[120px] rounded-md text-black mx-auto my-3 bg-white flex flex-col justify-center items-center shadow-blue-700'
          animate={animateSection}
        >
          <p className='text-center text-sm mt-3 font-roboto font-semibold'>Already got your website? You can Pay here..</p>
          <Link to='payments' className='bg-blue-800 text-white mt-2 w-1/2 py-0.5 text-center font-bold font-rubik rounded-sm hover:bg-blue-900'>PAY</Link>
        </motion.div>
      </div>
    </ParallaxLayer>
  )
}

export default Services
