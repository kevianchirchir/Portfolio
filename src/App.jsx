import { useCallback, useEffect, useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"

import Header from "./components/Header.jsx"
import Home from "./components/Home.jsx"
import Projects from "./components/Projects.jsx"
import About from "./components/About.jsx"
import Contact from "./components/Contact.jsx"

export default function App() {
  const appRef = useRef(null)
  const scrollRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const { scrollXProgress } = useScroll({
    container: scrollRef,
    axis: "x",
  })
  const backgroundPositionX = useTransform(
    scrollXProgress,
    [0, 1],
    prefersReducedMotion ? ["50%", "50%"] : ["-8%", "8%"],
  )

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
    <motion.div
      ref={appRef}
      className="stone-taupe-background relative h-screen w-screen overflow-hidden text-white"
      style={{ backgroundPositionX }}
    >
      <Header scrollRef={scrollRef} onNavigate={navigateToSection} />
      <main
        ref={scrollRef}
        id="main-content"
        aria-label="Portfolio sections"
        tabIndex={0}
        className="hide-scrollbar relative z-10 flex h-screen w-screen snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-smooth focus-visible:outline-none"
      >
        <Home scrollRef={scrollRef} onNavigate={navigateToSection} />
        <Projects scrollRef={scrollRef} />
        <About scrollRef={scrollRef} />
        <Contact scrollRef={scrollRef} />
      </main>
    </motion.div>
  )
}

