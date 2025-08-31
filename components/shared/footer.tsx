"use client"
import React from 'react'
import { motion } from 'motion/react'
import { Button } from '../ui/button'
import Image from 'next/image'

const FooterSection = () => {
  return (
    <motion.footer
      className="bg-black text-white px-4 py-16 md:py-24 relative min-h-[60vh]"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <div className=" mx-auto flex flex-col items-center md:items-end justify-between h-full">
        <motion.div
          className="text-center md:text-right flex flex-col items-center md:items-end justify-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <p className="text-xl md:text-2xl text-gray-400 ">
            WE WOULD LOVE TO
            <br />
            HEAR MORE FROM YOU
          </p>
          <Button
            variant="outline"
            className="bg-transparent border-white text-white hover:bg-white hover:text-black transition-all duration-200 ease-in-out"
          >
            GET IN TOUCH
          </Button>
        </motion.div>

        <motion.div
          className="-mt-5 text-center w-full overflow-hidden"
          initial={{ opacity: 1, scale: 1, y: 500 }}
          animate={{ opacity: 1, scale: 1, y: 100 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <Image
            src="/logo-black-nobg.png"
            alt="Algonots Logo"
            width={500}
            height={900}
            className="mx-auto object-cover  brightness-100 invert-100"
          />
        </motion.div>
      </div>
      <div className="absolute bottom-10 left-0 w-full px-4  flex justify-center md:justify-start">
        <span className="text-xs text-gray-500">©Algonots {new Date().getFullYear()}</span>
      </div>
    </motion.footer>
  )
}

export default FooterSection