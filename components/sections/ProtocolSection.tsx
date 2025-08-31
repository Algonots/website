"use client"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

export function ProtocolSection() {
  const secondSectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: secondSectionRef,
    offset: ["start end", "end start"],
  })
  const imageScale = useTransform(scrollYProgress, [0, 0.76, 1], [0.6, 1.9, 1.8])
  const imageOpacity = useTransform(scrollYProgress, [0, 0.8], [0.9, 1])
  const videoY = useTransform(scrollYProgress, [0, 0.5, 1], [200, 0, -100])

  return (
    <motion.section
      className="bg-black text-white min-h-screen relative overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <div ref={secondSectionRef} className="relative z-0 px-4 md:px-8 py-16 md:py-24">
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
          y: videoY,
        }}
      >
        <div className="w-full max-w-4xl aspect-video flex items-center justify-center">
          <video
            className="w-full h-full object-cover rounded-md"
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
  )
}
