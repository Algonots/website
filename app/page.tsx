"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { ProjectCard } from "@/components/ui/Project-card"
import { JoinGridModal } from "@/components/modals/JoinGridModal"
import FooterSection from "@/components/shared/footer"

export default function HomePage() {
  const secondSectionRef = useRef<HTMLDivElement>(null)
  const [isJoinGridModalOpen, setIsJoinGridModalOpen] = useState(false)
  // const thirdSectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: secondSectionRef,
    offset: ["start end", "end start"],
  })
  // const { scrollYProgress: thirdSectionScroll } = useScroll({
  //   target: thirdSectionRef,
  //   offset: ["start end", "end start"],
  // })

  const imageScale = useTransform(scrollYProgress, [0, 0.76, 1], [0.6, 1.9, 1.8])
  const imageOpacity = useTransform(scrollYProgress, [0, 0.8], [0.9, 1])
  const videoY = useTransform(scrollYProgress, [0, 0.5, 1], [200, 0, -300])

  // const fontWeight1 = useTransform(thirdSectionScroll, [0, 0.25], [400, 600]) 
  // const fontWeight2 = useTransform(thirdSectionScroll, [0.25, 0.5], [400, 600]) 
  // const fontWeight3 = useTransform(thirdSectionScroll, [0.5, 0.65], [400, 650])
  // const fontWeight4 = useTransform(thirdSectionScroll, [0.65, 0.75], [400, 650]) 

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
          <motion.div
            className=""
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <h2 className="text-5xl md:text-4xl font-bold text-black tracking-wider uppercase">
              {["THIS.", "IS.", "WHERE.", "WORK.", "REWRITES."].map((word, index) => (
                <motion.span
                  key={index}
                  className="inline-block mr-4"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.4 + index * 0.15,
                    ease: "easeOut"
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </h2>
            <p className="text-xl md:text-3xl text-black leading-tight mt-4 w-1/2">
              {[
                "Welcome", "to", "the", "open", "gig", "ecosystem.",
                "Interoperable.", "Verified.", "Decentralized.",
                "Built", "for", "startups,", "researchers,", "freelancers,", "platforms—everyone."
              ].map((word, index) => (
                <motion.span
                  key={index}
                  className="inline-block mr-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 1 + index * 0.08,
                    ease: "easeOut"
                  }}
                >
                  {word}
                  {(index === 5 || index === 8) && <br />}
                </motion.span>
              ))}
            </p>
            
          </motion.div>
          

          <div className="w-full mb-12 flex flex-col gap-8">
            <motion.div
              className="mb-5 text-center w-full"
              initial={{ opacity: 1, scale: 1, y: 500 }}
              animate={{ opacity: 1, scale: 1, y: 60 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              <Image
                src="/logo-black-nobg.png"
                alt="Algonots Logo"
                width={700}
                height={700}
                className="mx-auto "
              />
            </motion.div>

              <motion.div
                className="flex flex-col md:flex-row gap-4 w-full justify-center items-center"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
              >
                {/* <a
                  href="https://calendly.com/algonots/lets-talk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <motion.button
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
                    className="w-full sm:w-auto"
                  >
                    <Button
                      variant="outline"
                      className="w-full sm:w-auto text-lg bg-black text-white hover:bg-white hover:text-black hover:border-black transition-colors duration-200 ease-in-out px-6 py-2 font-semibold"
                    >
                      Let&apos;s Talk
                    </Button>
                  </motion.button>
                </a> */}
                <motion.button
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
                  className="w-full sm:w-auto"
                  onClick={() => setIsJoinGridModalOpen(true)}
                >
                  <Button
                    variant="default"
                    className="w-full sm:w-auto text-lg bg-white text-black hover:bg-black hover:text-white  border-2 border-black transition-colors duration-200 ease-in-out px-6 py-2 font-semibold"
                  >
                    Join the Grid
                  </Button>
                </motion.button>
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
        <div className="relative z-0 px-4 md:px-8 py-16 md:py-24">
          <div className="mx-auto">
            <div className="flex flex-col md:flex-row justify-between">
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

        <motion.div
          className="absolute bottom-0 left-1/2 transform -translate-x-1/2 flex items-center justify-center"
          style={{
            scale: imageScale,
            opacity: imageOpacity,
            y: videoY,
          }}
        >
          <div className="w-full flex items-center justify-center z-50">
            <video
              className="w-full h-full object-cover rounded-md bg-transparent"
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
      {/* <motion.section
        ref={thirdSectionRef}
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
            <h2 className="text-4xl md:text-5xl lg:text-6xl leading-tight text-black">
              <motion.span
                style={{ fontWeight: fontWeight1, display: "block", transition: "font-weight 0.3s ease" }}
                className="font-regular"
              >
                WE TURN
              </motion.span>
              <motion.span
                style={{ fontWeight: fontWeight2, display: "block", transition: "font-weight 0.3s ease" }}
                className="font-regular"
              >
                CHALLENGES INTO GIGS
              </motion.span>
              <motion.span
                style={{
                  fontWeight: fontWeight3,
                  display: "block",
                  marginTop: "1rem",
                  transition: "font-weight 0.3s ease",
                }}
                className="font-regular"
              >
                AND
              </motion.span>
              <motion.span
                style={{ fontWeight: fontWeight4, display: "block", transition: "font-weight 0.3s ease" }}
                className="font-regular"
              >
                GIGS INTO IMPACT
              </motion.span>
            </h2>
          </motion.div>
        </div>
      </motion.section> */}

      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-bold text-black mb-12 tracking-wider uppercase">LATEST PROJECTS</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <ProjectCard
                title="ONETAC"
                description="Unifies network transforming tourism by making India’s stories, experiences, and opportunities accessible to all"
                imageUrl="/onetac.webp"
                imageAlt="ONETAC project preview"
                tags={["Prototype", "UI-UX", "Web Development"]}
                href="https://onetac.org/"
              />

              <ProjectCard
                title="QSEVERSE"
                description="Your digital passport to store, own, and share learning credentials — secure, global, and tamper-proof"
                imageUrl="/qseverse.webp"
                imageAlt="QSEVERSE project preview"
                tags={["UI-UX", "Web Development"]}
                href="https://qseverse.com/"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <FooterSection />

      {/* Join Grid Modal */}
      <JoinGridModal
        isOpen={isJoinGridModalOpen}
        onClose={() => setIsJoinGridModalOpen(false)}
      />
    </div>
  )
}