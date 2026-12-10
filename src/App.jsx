import { useCallback, useEffect, useRef } from "react"
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react"

import Header from "./components/Header.jsx"
import Home from "./components/Home.jsx"
import Projects from "./components/Projects.jsx"
import About from "./components/About.jsx"
import Contact from "./components/Contact.jsx"

function ParallaxBackground({ scrollRef }) {
  const prefersReducedMotion = useReducedMotion()
  const scrollXProgress = useMotionValue(0)
  useEffect(() => {
    const container = scrollRef.current
    if (!container) return undefined

    const updateScrollProgress = () => {
      const maxScroll = container.scrollWidth - container.clientWidth
      const progress = maxScroll > 0 ? container.scrollLeft / maxScroll : 0
      scrollXProgress.set(Math.max(0, Math.min(1, progress)))
    }

    updateScrollProgress()
    container.addEventListener("scroll", updateScrollProgress, { passive: true })
    window.addEventListener("resize", updateScrollProgress)

    return () => {
      container.removeEventListener("scroll", updateScrollProgress)
      window.removeEventListener("resize", updateScrollProgress)
    }
  }, [scrollRef, scrollXProgress])
  const farDrift = useTransform(
    scrollXProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-24, 24],
  )
  const nearDrift = useTransform(
    scrollXProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [24, -24],
  )
  const ringRotation = useTransform(
    scrollXProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-10, 10],
  )

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <motion.div
        className="absolute top-[8%] right-[12%] size-[min(42vw,34rem)] rounded-full border border-white/10 bg-[radial-gradient(circle_at_32%_32%,rgb(255_236_204_/_0.18),rgb(255_255_255_/_0.025)_52%,transparent_72%)] shadow-[inset_0_0_70px_rgb(255_255_255_/_0.04)]"
        style={{ x: farDrift, rotate: ringRotation }}
      />
      <motion.div
        className="absolute bottom-[8%] left-[12%] size-[min(28vw,22rem)] rounded-full bg-[radial-gradient(circle,rgb(224_194_160_/_0.22),rgb(255_255_255_/_0.035)_48%,transparent_72%)] blur-xl"
        style={{ x: nearDrift }}
      />
      <motion.div
        className="absolute right-[24%] bottom-[24%] size-28 rounded-full border border-white/10"
        style={{ x: farDrift, rotate: ringRotation }}
      />
      <motion.div
        className="absolute top-[24%] left-[24%] size-2 rounded-full bg-white/50 shadow-[0_0_20px_rgb(255_255_255_/_0.7)]"
        style={{ x: nearDrift }}
      />
    </div>
  )
}

export default function App() {
  const appRef = useRef(null)
  const scrollRef = useRef(null)

  const scrollToSection = useCallback((id) => {
    const container = scrollRef.current
    const section = document.getElementById(id)
    if (!container || !section) return

    const containerLeft = container.getBoundingClientRect().left
    const sectionLeft =
      container.scrollLeft + section.getBoundingClientRect().left - containerLeft
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth"

    container.scrollTo({ left: sectionLeft, behavior })
  }, [])

  const navigateToSection = useCallback(
    (event, id) => {
      event.preventDefault()
      if (window.location.hash !== `#${id}`) {
        window.history.pushState(null, "", `#${id}`)
      }
      scrollToSection(id)
    },
    [scrollToSection],
  )

  useEffect(() => {
    const root = appRef.current
    if (!root) return undefined

    let wheelCooldown
    const handleWheel = (event) => {
      if (
        event.ctrlKey ||
        event.shiftKey ||
        Math.abs(event.deltaX) >= Math.abs(event.deltaY) ||
        !scrollRef.current
      ) {
        return
      }

      event.preventDefault()
      if (wheelCooldown) return

      const container = scrollRef.current
      const panels = Array.from(container.querySelectorAll("[data-horizontal-panel]"))
      if (!panels.length) return

      const currentIndex = panels.reduce((nearestIndex, panel, index) => {
        const panelLeft =
          container.scrollLeft +
          panel.getBoundingClientRect().left -
          container.getBoundingClientRect().left
        const nearestPanelLeft =
          container.scrollLeft +
          panels[nearestIndex].getBoundingClientRect().left -
          container.getBoundingClientRect().left

        return Math.abs(panelLeft - container.scrollLeft) <
          Math.abs(nearestPanelLeft - container.scrollLeft)
          ? index
          : nearestIndex
      }, 0)
      const nextIndex = Math.max(
        0,
        Math.min(panels.length - 1, currentIndex + Math.sign(event.deltaY)),
      )

      if (nextIndex === currentIndex) return

      const nextPanel = panels[nextIndex]
      const nextPanelLeft =
        container.scrollLeft +
        nextPanel.getBoundingClientRect().left -
        container.getBoundingClientRect().left
      container.scrollTo({ left: nextPanelLeft, behavior: "smooth" })
      wheelCooldown = window.setTimeout(() => {
        wheelCooldown = undefined
      }, 650)
    }

    root.addEventListener("wheel", handleWheel, { passive: false })
    return () => {
      root.removeEventListener("wheel", handleWheel)
      window.clearTimeout(wheelCooldown)
    }
  }, [])

  useEffect(() => {
    const navigateToCurrentHash = () => {
      const id = window.location.hash.slice(1)
      if (id) requestAnimationFrame(() => scrollToSection(id))
    }

    const previousScrollRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = "manual"
    if (window.location.hash) requestAnimationFrame(navigateToCurrentHash)
    window.addEventListener("popstate", navigateToCurrentHash)
    return () => {
      window.history.scrollRestoration = previousScrollRestoration
      window.removeEventListener("popstate", navigateToCurrentHash)
    }
  }, [scrollToSection])

  return (
    <div
      ref={appRef}
      className="app-viewport relative w-full overflow-hidden text-white"
    >
      <ParallaxBackground scrollRef={scrollRef} />
      <Header scrollRef={scrollRef} onNavigate={navigateToSection} />
      <main
        ref={scrollRef}
        id="main-content"
        aria-label="Portfolio sections"
        tabIndex={0}
        className="hide-scrollbar app-viewport relative z-10 flex w-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-smooth focus-visible:outline-none"
      >
        <Home onNavigate={navigateToSection} />
        <Projects onNavigate={navigateToSection} />
        <About />
        <Contact />
      </main>
    </div>
  )
}

