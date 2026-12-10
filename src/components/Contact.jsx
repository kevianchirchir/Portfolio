
import { motion } from "motion/react"
import ParallaxSection from "./ParallaxSection.jsx"

export default function Contact({ scrollRef }) {
  return (
    <ParallaxSection
      id="contact"
      scrollRef={scrollRef}
      contentClassName="items-center justify-center px-5 py-24 text-center sm:px-8"
    >
      <motion.div
        className="mx-auto flex w-full max-w-4xl flex-col items-center justify-center"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <p className="modern text-xs font-semibold tracking-[0.22em] text-white/70 uppercase sm:text-sm">
          Have a project in mind?
        </p>
        <h2 className="fancy mt-4 text-6xl leading-tight text-shadow-lg text-shadow-black/30 sm:text-8xl">
          Let&apos;s connect
        </h2>
        <p className="modern mt-10 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-2xl">
          I&apos;d love to hear what you&apos;re working on. Drop me a message and
          let&apos;s make something meaningful.
        </p>

        <motion.a
          href="mailto:kevianchirchirbiz@gmail.com"
          className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-stone-950 shadow-xl shadow-black/20 transition-colors hover:bg-amber-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.97 }}
        >
          Say hello
          <span aria-hidden="true">↗</span>
        </motion.a>

        <div className="mt-8 flex items-center gap-4">
          <a
            href="https://github.com/kevianchirchir"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-xl bg-stone-800/75 p-2 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <img src="/github.png" alt="" className="size-8" />
          </a>
          <a
            href="https://www.linkedin.com/in/kevian-chirchir-06a583300/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-xl bg-stone-800/75 p-2 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <img src="/linkedin.png" alt="" className="size-8" />
          </a>
        </div>

        <p className="mt-16 text-sm text-white/55">
          © {new Date().getFullYear()} Kevian
        </p>
      </motion.div>
    </ParallaxSection>
  )
}