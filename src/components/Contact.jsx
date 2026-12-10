
import { motion } from "motion/react"
import ParallaxSection from "./ParallaxSection.jsx"

export default function Contact() {
  return (
    <ParallaxSection
      id="contact"
      contentClassName="items-center justify-center px-4 py-10 text-center sm:px-8 sm:py-24"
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
        <h2         className="fancy mt-3 text-5xl leading-tight text-shadow-lg text-shadow-black/30 sm:mt-4 sm:text-8xl">
          Let&apos;s connect
        </h2>
        <p className="modern mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:mt-10 sm:text-2xl">
          I&apos;d love to hear what you&apos;re working on. Drop me a message and
          let&apos;s make something meaningful.
        </p>

        <motion.a
          href="mailto:kevianchirchirbiz@gmail.com"
          className="mt-6 inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-semibold text-stone-950 shadow-xl shadow-black/20 transition-colors hover:bg-amber-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:mt-9 sm:px-7 sm:py-4 sm:text-base"
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.97 }}
        >
          Say hello
          <span aria-hidden="true">↗</span>
        </motion.a>

        <div className="mt-6 flex items-center gap-3 sm:mt-8 sm:gap-4">
          <a
            href="https://github.com/kevianchirchir"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-xl bg-stone-800/75 p-2 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <img src="/github.png" alt="" className="size-7 sm:size-8" />
          </a>
          <a
            href="https://www.linkedin.com/in/kevian-chirchir-06a583300/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-xl bg-stone-800/75 p-2 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <img src="/linkedin.png" alt="" className="size-7 sm:size-8" />
          </a>
        </div>

        <p className="mt-8 text-xs text-white/55 sm:mt-16 sm:text-sm">
          © {new Date().getFullYear()} Kevian
        </p>
      </motion.div>
    </ParallaxSection>
  )
}