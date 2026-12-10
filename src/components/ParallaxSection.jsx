import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"

export default function ParallaxSection({
  id,
  className = "",
  contentClassName = "",
  scrollRef,
  children,
}) {
  const sectionRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const { scrollXProgress } = useScroll({
    container: scrollRef,
    target: sectionRef,
    axis: "x",
    offset: ["start end", "end start"],
  })
  const backgroundPositionX = useTransform(
    scrollXProgress,
    [0, 1],
    prefersReducedMotion ? ["50%", "50%"] : ["-8%", "8%"],
  )
  const farDrift = useTransform(
    scrollXProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-72, 72],
  )
  const nearDrift = useTransform(
    scrollXProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [96, -96],
  )
  const ringRotation = useTransform(
    scrollXProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-16, 16],
  )

  return (
    <motion.section
      ref={sectionRef}
      id={id}
      data-horizontal-panel
      className={`parallax-section stone-taupe-background relative isolate h-screen w-screen shrink-0 snap-always snap-start overflow-x-hidden overflow-y-auto ${className}`}
      style={{ backgroundPositionX }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <motion.div
          className="absolute -top-[10%] -right-[12%] size-[min(42vw,34rem)] rounded-full border border-white/10 bg-[radial-gradient(circle_at_32%_32%,rgb(255_236_204_/_0.18),rgb(255_255_255_/_0.025)_52%,transparent_72%)] shadow-[inset_0_0_70px_rgb(255_255_255_/_0.04)]"
          style={{ x: farDrift, rotate: ringRotation }}
        />
        <motion.div
          className="absolute -bottom-[12%] left-[8%] size-[min(28vw,22rem)] rounded-full bg-[radial-gradient(circle,rgb(224_194_160_/_0.22),rgb(255_255_255_/_0.035)_48%,transparent_72%)] blur-xl"
          style={{ x: nearDrift }}
        />
        <motion.div
          className="absolute right-[22%] bottom-[16%] size-28 rounded-full border border-white/10"
          style={{ x: farDrift, rotate: ringRotation }}
        />
        <motion.div
          className="absolute top-[22%] left-[18%] size-2 rounded-full bg-white/50 shadow-[0_0_20px_rgb(255_255_255_/_0.7)]"
          style={{ x: nearDrift }}
        />
      </div>
      <div className={`relative z-10 flex min-h-full w-full flex-col ${contentClassName}`}>
        {children}
      </div>
    </motion.section>
  )
}
