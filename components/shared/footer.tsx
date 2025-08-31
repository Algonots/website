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
      <div className="mx-auto flex flex-col items-center md:items-end justify-between h-full">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between w-full gap-8">
          {/* Contact Information */}
          <motion.div
            className="text-center md:text-left flex flex-col items-center md:items-start gap-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg md:text-xl font-semibold text-white mb-2">CONTACT</h3>
            <div className="space-y-2">
              <a 
                href="mailto:connect@algonots.com" 
                className="block text-gray-300 hover:text-white transition-colors duration-200"
              >
                connect@algonots.com
              </a>
              <a 
                href="tel:+919496138219" 
                className="block text-gray-300 hover:text-white transition-colors duration-200"
              >
                +91 9496138219
              </a>
            </div>
          </motion.div>

          {/* Get In Touch Section */}
          <motion.div
            className="text-center md:text-right flex flex-col items-center md:items-end justify-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <p className="text-xl md:text-2xl text-gray-400">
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
        </div>

        {/* Logo Section */}
        <motion.div
          className="text-center w-full overflow-hidden mt-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <Image
            src="/logo-black-nobg.png"
            alt="Algonots Logo"
            width={500}
            height={500}
            className="mx-auto object-contain brightness-100 invert"
          />
        </motion.div>
      </div>
      
      {/* Copyright */}
      <div className="absolute bottom-10 left-0 w-full px-4 flex justify-center md:justify-start">
        <span className="text-xs text-gray-500">©Algonots {new Date().getFullYear()}</span>
      </div>
    </motion.footer>
  )
}

export default FooterSection