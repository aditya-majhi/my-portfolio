import React from 'react'
import { TiTick } from 'react-icons/ti'
import { motion } from 'framer-motion'

const Notification = () => {
  return (
    <motion.div 
      className='w-[380px] h-[60px] bg-white absolute z-50 right-[10px] rounded-sm flex space-x-3 items-center px-3 shadow-md'
      initial={{
        x: '100vw'
      }}
      animate={{
        x: 0,
        transition: {
          duration: 0.4
        }
      }}
    >
      <TiTick className='text-2xl text-green-800'/>
      <p className='font-rubik'>Successfully Send</p>
    </motion.div>
  )
}

export default Notification
