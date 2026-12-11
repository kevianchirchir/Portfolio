
import { motion } from "motion/react"
import ParallaxSection from "./ParallaxSection.jsx"

export default function About() {
  return (
    <ParallaxSection
      id="about"
      contentClassName="justify-center px-5 py-24 sm:px-8 sm:py-28"
    >
      <motion.div
        className="mx-auto flex w-full max-w-6xl items-center justify-center"
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >

        <motion.div className="mx-auto flex w-full flex-col items-center justify-center text-center">

          <h1 className="fancy text-5xl sm:text-8xl mb-10">Sorry!</h1>
          <p className="modern mt-20 max-w-3xl px-4 text-center text-base leading-relaxed text-white/90 text-shadow-sm text-shadow-black/30 sm:mt-6 sm:px-6 sm:text-2xl"
          >I know you'd LOVE to learn about me, but unfortunately kev is rebuilding this page. Check back soon!</p>
        </motion.div>
      </motion.div>
    </ParallaxSection>
  )
}