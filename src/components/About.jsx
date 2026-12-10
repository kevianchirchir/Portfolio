
import { motion } from "motion/react"
import ParallaxSection from "./ParallaxSection.jsx"

export default function About({ scrollRef }) {
  return (
    <ParallaxSection
      id="about"
      scrollRef={scrollRef}
      contentClassName="justify-center px-5 py-24 sm:px-8 sm:py-28"
    >
      <motion.div
        className="mx-auto grid w-full max-w-6xl items-center gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-16"
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        
      </motion.div>
    </ParallaxSection>
  )
}