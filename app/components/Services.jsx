
import { assets } from '../../assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from "motion/react"

const Services = () => {

  const services = [
    {
      title: "UI/UX Design & Flutter Development",
      description: "Turning Figma designs into intuitive, polished cross-platform mobile apps with Flutter and Dart.",
      iconClass: "bg-rose-100 text-rose-600 dark:bg-rose-400/15 dark:text-rose-300",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
          <path d="M10 5.5h4" />
          <circle cx="12" cy="18.5" r=".6" fill="currentColor" stroke="none" />
        </svg>
      )
    },
    {
      title: "State Management",
      description: "Managing application state efficiently using BLoC, Cubit, and GetX for maintainable applications.",
      iconClass: "bg-violet-100 text-violet-600 dark:bg-violet-400/15 dark:text-violet-300",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 7v4M7 17v-2a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v2" />
          <circle cx="12" cy="5" r="2" />
          <circle cx="7" cy="19" r="2" />
          <circle cx="17" cy="19" r="2" />
        </svg>
      )
    },
    {
      title: "API Integration",
      description: "Integrating RESTful APIs and backend services using Laravel, PHP, and MySQL.",
      iconClass: "bg-sky-100 text-sky-600 dark:bg-sky-400/15 dark:text-sky-300",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 6l-4 12" />
          <path d="M3 4h3M18 20h3" />
        </svg>
      )
    },
    {
      title: "Responsive RTL/LTR Interfaces",
      description: "Creating adaptive interfaces with consistent Arabic RTL and English LTR experiences across mobile screens.",
      iconClass: "bg-emerald-100 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-300",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2.5" y="4" width="14" height="11" rx="1.5" />
          <path d="M6.5 19h6M9.5 15v4" />
          <rect x="17.5" y="9" width="4" height="10" rx="1" />
          <path d="M18.8 11h1.4" />
        </svg>
      )
    }
  ]

  return (
    <motion.div
        initial={{opacity:0}}
        whileInView={{opacity:1}}
        transition={{duration:1.5}}
        className='w-full px-[12%] py-10 scroll-mt-20' id='services'>

      <motion.h4 
        initial={{opacity:0 ,y:-20}}
        whileInView={{opacity:1 , y:0}}
        transition={{duration:0.75 ,delay:0.3}}
        className='text-center mb-2 text-lg font-Ovo'>
        What I Offer
      </motion.h4>

      <motion.h2
          initial={{opacity:0 ,y:-20}}
          whileInView={{opacity:1 , y:0}}
          transition={{duration:0.75 ,delay:0.5}}
          className='text-5xl text-center font-Ovo'>
        My Services
      </motion.h2>

      <motion.p
        initial={{opacity:0}}
        whileInView={{opacity:1}}
        transition={{duration:0.75 ,delay:0.7}}
        className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo text-sm sm:text-base'>
        I combine UI/UX design with Flutter development to create intuitive, responsive mobile experiences—from Figma concepts to polished, production-ready applications.
      </motion.p>

      <motion.div
          initial={{opacity:0}}
          whileInView={{opacity:1}}
          transition={{duration:0.9 ,delay:0.9}}
          className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 my-10'>

          {services.map(({ title, description, icon, iconClass }) => (

          <motion.div
            whileHover={{scale:1.03}}
            key={title}
            className='flex flex-col justify-between border border-gray-400 rounded-lg px-6 py-10 cursor-pointer hover:bg-lightHover hover:-translate-y-1 duration-500 hover:shadow-black dark:border-white/30 dark:hover:shadow-white dark:hover:bg-darkHover/50'>

            <div>
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconClass}`}>
                <div className="h-6 w-6">{icon}</div>
              </div>
              <h3 className='text-lg my-4 font-semibold text-gray-700 dark:text-white'>{title}</h3>
              <p className='text-sm text-gray-600 leading-6 dark:text-white/80'>{description}</p>
            </div>

            <a href='#' className='flex items-center gap-2 text-sm mt-6 font-medium text-gray-800 dark:text-white hover:underline'>
              Read More <Image src={assets.right_arrow} alt='' className='w-4 dark:invert' />
            </a>
          </motion.div>
        ))}
      </motion.div>

    </motion.div>
  )
}

export default Services
