
import { assets } from '../../assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from "motion/react"

const Header = ({isDarkMode, setIsDarkMode}) => {
  return (
    <div className='w-11/12 max-w-3xl mx-auto text-center h-screen flex flex-col justify-center items-center gap-4'>
      <motion.div 
        initial={{scale:0}}
        whileInView={{scale:1}}
        transition={{duration:1.2, type:"spring", stiffness:100}}>
        <Image src={assets.profile_img} alt='Alaa Akram Sarhan'
          className='w-40 h-40 border-4 border-white shadow-lg rounded-full object-cover' />
      </motion.div>

      <motion.h3
        initial={{y:-20 , opacity:0}}
        whileInView={{y:0 , opacity:1}}
        transition={{duration:0.9, delay:0.3}}
        className='flex items-end gap-2 text-xl md:text-2xl mb-3 font-Ovo dark:text-white'>
        Hi! I'm Alaa Akram Sarhan
        <Image src={assets.hand_icon} alt='Hand Icon' className='w-6' />
      </motion.h3>

      <motion.h1
        initial={{y:-30 , opacity:0}}
        whileInView={{y:0 , opacity:1}}
        transition={{duration:1.2, delay:0.5}}
        className='text-3xl sm:text-6xl lg:text-[64px] font-Ovo dark:text-white leading-tight'>
       Flutter Developer & UI/UX Designer
      </motion.h1>

      <motion.p 
        initial={{opacity:0}}
        whileInView={{opacity:1}}
        transition={{duration:0.9, delay:0.7}}
        className='max-w-2xl mx-auto font-Ovo text-sm sm:text-base text-gray-700 dark:text-white/80'>
        I bring UI/UX design and Flutter development together, turning Figma designs into intuitive, responsive mobile experiences for Arabic and English users.
      </motion.p>

      <motion.div
        initial={{opacity:0, y:12}}
        whileInView={{opacity:1, y:0}}
        transition={{duration:0.7, delay:0.85}}
        className='flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm font-medium'>
        <span className='rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-violet-700 dark:border-violet-300/20 dark:bg-violet-400/10 dark:text-violet-200'>
          UI/UX Design
        </span>
        <span aria-hidden='true' className='text-gray-400'>→</span>
        <span className='rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sky-700 dark:border-sky-300/20 dark:bg-sky-400/10 dark:text-sky-200'>
          Flutter Development
        </span>
      </motion.div>

      <div className='flex flex-col sm:flex-row items-center gap-4 mt-4'>

        <motion.a 
          initial={{y:30 , opacity:0}}
          whileInView={{y:0 , opacity:1}}
          transition={{duration:0.9, delay:1}}
          href='#contact' 
          className='px-10 py-3 bg-black border border-white text-white rounded-full flex items-center gap-2 dark:bg-transparent dark:border-white hover:bg-gray-800 dark:hover:bg-white/10 transition-all duration-300'>
          Contact Me
          <Image src={assets.right_arrow_white} alt='' className='w-4' />
        </motion.a>

        <motion.a 
          initial={{y:30 , opacity:0}}
          whileInView={{y:0 , opacity:1}}
          transition={{duration:0.9, delay:1.2}}
          href='/cv'
          className='px-10 py-3 border border-gray-500 rounded-full flex items-center gap-2 bg-white text-gray-800 dark:bg-white dark:text-black hover:bg-gray-100 transition-all duration-300'>
          View My Resume
          <Image src={assets.download_icon} alt='' className='w-4' />
        </motion.a>

      </div>
    </div>
  )
}

export default Header
