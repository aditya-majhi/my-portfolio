import React, { useEffect, useRef } from 'react'
import { motion, useAnimation, useInView } from 'framer-motion'
import { ParallaxLayer } from '@react-spring/parallax'
import aboutImg from '../assets/about-illustration.png'
import { SiGithub, SiJavascript, SiFirebase, SiTailwindcss, SiTypescript, SiRedux, SiNodedotjs, SiReact, SiCss3, SiHtml5 } from 'react-icons/si'
import { TbBrandCpp } from 'react-icons/tb'

const About = () => {

    const ref = useRef(null);
    const isInView = useInView(ref , {amount: 0.35, once: true });
    const animateH1 = useAnimation() ;
    const animateDiv = useAnimation() ;
    const animateP = useAnimation() ;
    const animateIcons = useAnimation() ;

    useEffect(() => {
        if(isInView){
            animateH1.start({
                opacity: 1 ,
                transition: {
                    duration: 1.7
                }
            })
            animateDiv.start({
                x: 0,
                transition: {
                    duration: 0.4
                }
            })
            animateP.start({
                opacity:1,
                transition: {
                    duration: 1.2
                }
            })
            animateIcons.start({
                x: 0,
                transition: {
                    duration: 0.4
                }
            })
        }
        if(!isInView){
            animateH1.start({
                opacity: 0
            })
            animateDiv.start({
                x: '-100vw'
            })
            animateP.start({
                opacity: 0
            })
            animateIcons.start({
               x: '100vw' 
            })
        }
    }, [isInView])

    return (
        <ParallaxLayer
            className='w-full h-full scroll-smooth'
            offset={1}
        >
            <div className='flex flex-col lg:flex-row justify-between h-[90%] m-auto w-[85%] mt-4 items-center' ref={ref} id='about'>
                <section className='md:w-1/2 my-auto mx-auto space-y-5'>
                    <motion.h1
                        className='text-2xl font-bold md:text-4xl text-[#1c1b46] font-merriweather mx-auto'
                        animate={animateH1}
                    >
                        About Me
                    </motion.h1>
                    <motion.div 
                        className='space-y-2.5 font-roboto text-sm sm:text-[16px] font-semibold'
                        animate={animateDiv}
                    >
                        <p>My name is <span className='bg-gradient-to-b from-orange-700 to-orange-300 font-bold text-[18px] text-transparent bg-clip-text'> Aditya Majhi. </span> I am 19 years old. I live in Bhubaneswar, Odisha, India. I am a self-taught developer.</p>
                        
                        <p>Web development has been my main focus. But, I am pretty good in web designing also. I love the process of using and learning new technologies. I enjoy spending time creating and improving websites.</p>
                        
                        <p>I use VS-Code as my favorite Code Editor. I have built multiple websites and helped people to create their websites.</p>
                    </motion.div>
                </section>

                <section className=' md:w-[70%] lg:w-1/2 my-auto mx-auto'>
                    <motion.img
                        src={aboutImg}
                        className='w-full sm:w-4/5 mx-auto mt-4'
                        animate={{ y: -6 }}
                        initial={{ y: 6 }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                </section>
            </div>

            <div className='bg-gray-400 w-[100vw] h-11 absolute bottom-0 flex items-center sm:space-x-6 px-3 justify-center' >
                <motion.p 
                    className='text-gray-800 font-semibold font-rubik text-sm sm:text-lg'
                    animate={animateP}
                >
                    My Skills :
                </motion.p>

                <motion.div 
                    className='flex space-x-1.5 sm:space-x-3 text-sm sm:text-[20px] items-center mx-auto w-fit text-gray-700'
                    animate={animateIcons}
                >
                    <SiJavascript className='rounded-sm' />
                    <SiHtml5 className='' />
                    <SiCss3 className='' />
                    <TbBrandCpp className='' />
                    <SiReact className='' />
                    <SiNodedotjs className='' />
                    <SiRedux className='' />
                    <SiTypescript className='rounded-sm' />
                    <SiTailwindcss className='' />
                    <SiFirebase className='' />
                    <SiGithub className='' />
                </motion.div>
            </div>
        </ParallaxLayer>
    )
}

export default About
