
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
        <div>
          <p className="modern mb-3 text-xs font-semibold tracking-[0.22em] text-white/70 uppercase sm:text-sm">
            A little about me
          </p>
          <h2 className="fancy text-6xl leading-tight text-shadow-lg text-shadow-black/30 sm:text-7xl">
            Curious by nature.
            <br />
            Developer by craft.
          </h2>
        </div>

        <div className="rounded-3xl border border-white/15 bg-stone-950/35 p-6 shadow-2xl shadow-black/20 backdrop-blur-md sm:p-9">
          <p className="modern text-xl leading-relaxed text-white sm:text-2xl">
            I&apos;m an aspiring full-stack software engineer creating innovative,
            user-focused technical solutions.
          </p>
          <p className="mt-5 leading-relaxed text-white/75 sm:text-lg">
            I enjoy learning new tools, solving practical problems, and bringing
            thoughtful details together into a smooth experience.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm text-white/60">Focus</p>
              <p className="modern mt-1 text-lg text-white">Full-stack development</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm text-white/60">Favorite tools</p>
              <p className="modern mt-1 text-lg text-white">React &amp; Python</p>
            </div>
          </div>
        </div>
      </motion.div>
    </ParallaxSection>
  )
}