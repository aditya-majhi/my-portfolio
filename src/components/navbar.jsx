import React from 'react'
import { useState } from 'react'
import logo from '../assets/logo.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons'
import { motion } from 'framer-motion'
import { HashLink as Link } from 'react-router-hash-link'

const Navbar = () => {

    const [showMenu, setShowMenu] = useState(false);

    const handleClick = () => {
        setShowMenu(!showMenu);
    }

    const navLinkStyles = ({ isActive }) => {
        return {
            color: isActive ? "#FFB200" : "#000000",
        }
    }

    return (
        <>
            <nav className='p-2 flex items-center justify-between w-[100%] bg-transparent shadow-sm text-white z-20 backdrop-blur-[3px] absolute'>
                <div className='flex items-center justify-between mx-3 w-full sm:w-fit'>
                    <motion.div
                        animate={{ scale: 1.13 }}
                        initial={{ scale: 0 }}
                        transition={{ duration: 0.4 }}
                    >
                        <img className='h-8 sm:h-10' src={logo} alt="logo" />
                    </motion.div>
                    <FontAwesomeIcon icon={faBars} size='lg' className='sm:hidden text-gray-400' onClick={handleClick} />
                </div>
                <div className='flex space-x-2.5 lg:space-x-4 mr-3'>
                    <ul className='hidden sm:flex space-x-5 items-center font-semibold font-roboto text-gray-300'>
                        <Link to='#main' className='cursor-pointer hover:text-orange-400'>
                            Intro
                        </Link>
                        <Link to='#about' className='cursor-pointer hover:text-orange-400'>
                            About
                        </Link>
                        <Link to='#services' className="cursor-pointer hover:text-orange-400">
                            Services
                        </Link>
                        <Link to='#projects' className='cursor-pointer hover:text-orange-400'>
                            Projects
                        </Link>
                        <Link to='#contacts' className='cursor-pointer hover:text-orange-400'>
                            Contact
                        </Link>
                        <Link to='https://drive.google.com/file/d/1H_t88ry8WuyqA-d53kpmM1TpsAipA3H7/view?pli=1' rel='noopener' target='_blank' className='cursor-pointer hover:text-orange-400'>
                            <button className='text-[14px] bg-gray-200 px-3 py-1 font-bold rounded-sm text-black'>Resume</button>
                        </Link>
                    </ul>
                </div>
            </nav>
            {showMenu &&
                <motion.div className='bg-black/70 absolute top-0 w-full h-full ease-in-out duration-500 z-30' onClick={handleClick}>
                    <motion.aside
                        className='bg-white h-full w-3/4 py-3 px-3 absolute left-0 ease-in-out'
                        animate={showMenu ? { width: '75%' } : { width: 0 }}
                        initial={{ width: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <motion.div className='flex justify-between items-center'>
                            <div className='text-lg font-semibold pr-4'>
                                <img className='h-8 md:h-10' src={logo} alt="logo" />
                            </div>
                            <div className='' onClick={handleClick}>
                                <FontAwesomeIcon icon={faXmark} size='lg' />
                            </div>
                        </motion.div>
                        <ul className='text-lg my-6 space-y-3 font-semibold flex flex-col font-roboto'>
                            <Link className='cursor-pointer hover:text-orange-400' to='#main'>
                                Intro
                            </Link>
                            <Link className='cursor-pointer hover:text-orange-400' to='#about'>
                                About
                            </Link>
                            <Link className="cursor-pointer hover:text-orange-400" to='#services'>
                                Services
                            </Link>
                            <Link className='cursor-pointer hover:text-orange-400' to='#projects'>
                                Projects
                            </Link>
                            <Link className='cursor-pointer hover:text-orange-400' to='#contacts'>
                                Contact
                            </Link>
                            <Link to='https://drive.google.com/file/d/1H_t88ry8WuyqA-d53kpmM1TpsAipA3H7/view?pli=1'     className='cursor-pointer hover:text-orange-400' rel='noopener' target='_blank'
                            >
                                <button className='bg-[#09082E] px-3 py-1 font-bold rounded-[3px] text-gray-200'>Resume</button>
                            </Link>
                        </ul>
                    </motion.aside>
                </motion.div>}
        </>
    )
}

export default Navbar
