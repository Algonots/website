"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function HomePage() {
  const secondSectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: secondSectionRef,
    offset: ["start end", "end start"],
  })


  const imageScale = useTransform(scrollYProgress, [0, 0.76, 1], [0.6, 1.9, 1.8])
  const imageOpacity = useTransform(scrollYProgress, [0, 0.8], [0.9, 1])

  return (
    <div className="overflow-hidden text-black">
      {/* Hero Section */}
      <motion.section
        className="px-4 md:px-8 py-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="mx-auto w-full h-screen flex flex-col items-start justify-between">
          {/* Top text */}
          <motion.div
            className=""
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <h2 className="text-sm md:text-2xl font-bold text-black tracking-wider uppercase">
              THIS. IS. WHERE. WORK. REWRITES.
            </h2>
            <p className="text-sm md:text-xl text-black max-w-md leading-relaxed">
              Welcome to the open gig ecosystem.
              <br />
              Interoperable. Verified. Decentralized.
              <br />
              Built for startups, researchers, freelancers, platforms—everyone.
            </p>
          </motion.div>

          <div className="w-full ">
            {/* Main brand name */}
            <motion.div
              className="mb-5 text-center w-full"
              initial={{ opacity: 1, scale: 1, y: 500 }}
              animate={{ opacity: 1, scale: 1, y: 60}}
              transition={{ duration: 1, delay: 0.4 }}
            >
              {/* <h1
                className="w-full text-center font-black tracking-tight leading-none"
                style={{ fontSize: "clamp(3rem, 17vw, 17rem)" }}
              >
                ALGONOTS
              </h1> */}
              <Image
                src="/logo-black-nobg.png"
                alt="Algonots Logo"
                width={500}
                height={500}
                className="mx-auto -mt-12"
              />
            </motion.div>

            {/* Launch info */}
            <motion.div
              className="flex flex-col md:flex-row items-center md:justify-between justify-center w-full "
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            >
              <p className="text-sm md:text-base mb-4 md:mb-0">Launching September 1st, 2025</p>
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  className="text-2xl bg-black text-white hover:bg-white hover:text-black hover:border-black transition-colors duration-200 ease-in-out px-4 py-2"
                >
                  Get Notified
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>



      {/* Second Section - A New Protocol for Work */}
      <motion.section
        ref={secondSectionRef}
        className="bg-black text-white min-h-screen relative overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <div className="relative z-10 px-4 md:px-8 py-16 md:py-24">
          <div className="mx-auto">
            <div className="flex flex-col md:flex-row justify-between">
              {/* Left content */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8">
                  A NEW PROTOCOL
                  <br />
                  FOR WORK.
                </h2>
              </motion.div>

              <motion.div
                className="text-sm md:text-base text-gray-300 leading-relaxed w-full lg:w-1/4"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <p>
                  We&apos;re building Algonots first Decentralized

                  and that combines... to the ecosystem

                  of work. Algonots is the first protocol

                  that enables truly decentralized work

                  coordination, verification, and payment

                  across multiple platforms and

                  organizations. Built on open standards

                  that work with existing tools seamlessly.
                </p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Animated background image */}
        <motion.div
          className="absolute bottom-0 left-1/2 transform -translate-x-1/2 flex items-center justify-center w-3/4"
          style={{
            scale: imageScale,
            opacity: imageOpacity,
          }}
        >
          <div className="w-full max-w-4xl mx-4 aspect-video bg-gray-800 rounded-lg flex items-center justify-center">
            <video
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="/Algnots Vid.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </motion.div>
      </motion.section>

      {/* Third Section - Challenges into Gigs */}
      <motion.section
        className="bg-gray-100 py-16 md:py-24"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p className="text-sm md:text-base font-bold text-black mb-8 tracking-wider uppercase">LATEST PROJECTS</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-black">
              WE TURN
              <br />
              CHALLENGES INTO GIGS
              <br />
              <span className="block mt-4">AND</span>
              GIGS INTO IMPACT
            </h2>
          </motion.div>
        </div>
      </motion.section>

    </div>
  )
}
