import { AnimatePresence, motion } from "motion/react"
import { createPortal } from "react-dom"
import { useEffect, useRef, useState } from "react"
import ParallaxSection from "./ParallaxSection.jsx"
import "./Projects.css"

const projects = [
  {
    name: "Spotless",
    images: ["/spotless.png", "/spotless_p2.png" ],
    description:
      "A lightweight Spotify desktop client built with React and Python, designed to provide a cleaner music-listening experience without the overhead of a traditional desktop application.",
    technologies: ["React", "Python", "PyWebView", "Spotify Playback SDK"],
    githubUrl: "https://github.com/kevianchirchir/spotless",
    isComplete: false,
  },
  {
    name: "Volt System Monitor",
    images: ["/volt.gif", "/volt_p2.png"],
    description: "Volt is a desktop system monitoring application designed to make tracking your PC's performance simple, accessible, and visually appealing Monitor your hardware in real time, explore system statistics, and keep an eye on the resources powering your machine — all from one centralized dashboard. ",
    technologies: ["React", "Python", "PyWebView", "psutil", "nvidia"],
    githubUrl: "https://github.com/kevianchirchir/spotless",
    isComplete: false,
  },
]

export default function Projects({ onNavigate }) {
  const sliderRef = useRef(null)
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeImage, setActiveImage] = useState(0)
  const [slideDirection, setSlideDirection] = useState(1)
  const [isGalleryPaused, setIsGalleryPaused] = useState(false)

  useEffect(() => {
    if (selectedProject === null) return undefined

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedProject(null)
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [selectedProject])

  useEffect(() => {
    if (selectedProject === null || selectedProject.images.length < 2 || isGalleryPaused) return undefined

    const interval = window.setInterval(() => {
      setSlideDirection(1)
      setActiveImage((current) => (current + 1) % selectedProject.images.length)
    }, 2500)

    return () => window.clearInterval(interval)
  }, [selectedProject, isGalleryPaused])

  const scrollSlider = (direction) => {
    if (!sliderRef.current) return
    sliderRef.current.scrollBy({
      left: direction * sliderRef.current.clientWidth * 0.8,
      behavior: "smooth",
    })
  }

  const openProject = (project) => {
    setActiveImage(0)
    setIsGalleryPaused(false)
    setSelectedProject(project)
  }

  return (
    <ParallaxSection
      id="projects"
      className="projects-page"
    >
      <motion.div
        className="projects-heading"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        <h1 className="fancy text-5xl text-shadow-lg text-shadow-black/40 sm:text-8xl">My Projects</h1>

      </motion.div>

      <motion.div
        className="projects-slider-wrap"
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
      >
        <button
          className="slider-arrow slider-arrow-left"
          type="button"
          aria-label="Scroll projects left"
          onClick={() => scrollSlider(-1)}
        >
          <span aria-hidden="true">‹</span>
        </button>

        <div className="projects-slider hide-scrollbar" ref={sliderRef}>
          {projects.map((project, index) => (
            <motion.button
              key={project.name}
              className="project-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              type="button"
              onClick={() => openProject(project)}
              whileHover={{ y: -7, scale: 1.025 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.45, delay: index * 0.1, ease: "easeOut" }}
              aria-label={`View details for ${project.name}`}
            >
              <img
                className="project-card-image"
                src={project.images[0]}
                alt={`${project.name} project preview`}
              />
              <span className="project-card-shade" aria-hidden="true" />
              <span
                className={`project-status ${project.isComplete ? "is-complete" : "is-progress"}`}
              >
                <span className="project-status-dot" aria-hidden="true" />
                {project.isComplete ? "Complete" : "In progress"}
              </span>
              <span className="project-card-caption">
                <span className="project-card-title">{project.name}</span>
                <span className="project-card-hint">View project <span aria-hidden="true">↗</span></span>
              </span>
            </motion.button>
          ))}
        </div>

        <button
          className="slider-arrow slider-arrow-right"
          type="button"
          aria-label="Scroll projects right"
          onClick={() => scrollSlider(1)}
        >
          <span aria-hidden="true">›</span>
        </button>
      </motion.div>

      <a
        className="projects-scroll-cue"
        href="#about"
        onClick={(event) => onNavigate(event, "about")}
      >
        Swipe left or tap to continue
        <span aria-hidden="true">→</span>
      </a>

      {createPortal(
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="project-modal-backdrop"
              role="presentation"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) setSelectedProject(null)
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.section
                className="project-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.98 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
              >
              <button
                className="project-modal-close"
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
              >
                ×
              </button>

              <div className="project-modal-gallery">
                <AnimatePresence initial={false} mode="popLayout" custom={slideDirection}>
                  <motion.img
                    key={selectedProject.images[activeImage]}
                    className="project-modal-image"
                    src={selectedProject.images[activeImage]}
                    alt={`${selectedProject.name} preview ${activeImage + 1}`}
                    initial={{ x: `${slideDirection * 100}%` }}
                    animate={{ x: "0%" }}
                    exit={{ x: `${slideDirection * -100}%` }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>
                {selectedProject.images.length > 1 && (
                  <>
                    <div className="gallery-controls">
                      <svg
                        key={activeImage}
                        className={`gallery-progress ${isGalleryPaused ? "is-paused" : ""}`}
                        aria-hidden="true"
                        viewBox="0 0 36 36"
                      >
                        <circle className="gallery-progress-track" cx="18" cy="18" r="15" />
                        <circle className="gallery-progress-ring" cx="18" cy="18" r="15" />
                      </svg>
                      <button
                        className="gallery-pause-button"
                        type="button"
                        aria-label={isGalleryPaused ? "Resume automatic image scrolling" : "Pause automatic image scrolling"}
                        aria-pressed={isGalleryPaused}
                        onClick={() => setIsGalleryPaused((paused) => !paused)}
                      >
                        {isGalleryPaused ? (
                          <span aria-hidden="true" className="gallery-play-icon" />
                        ) : (
                          <span aria-hidden="true" className="gallery-pause-icon" />
                        )}
                      </button>
                    </div>
                    <div className="gallery-dots" aria-label="Choose project photo">
                      {selectedProject.images.map((image, index) => (
                        <button
                          key={image}
                          className={`gallery-dot ${index === activeImage ? "is-active" : ""}`}
                          type="button"
                          aria-label={`Show project photo ${index + 1}`}
                          aria-current={index === activeImage ? "true" : undefined}
                          onClick={() => {
                            setSlideDirection(index >= activeImage ? 1 : -1)
                            setActiveImage(index)
                          }}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className="project-modal-details">
                <div className="project-modal-topline">
                  <span
                    className={`project-status ${selectedProject.isComplete ? "is-complete" : "is-progress"}`}
                  >
                    <span className="project-status-dot" aria-hidden="true" />
                    {selectedProject.isComplete ? "Complete" : "In progress"}
                  </span>
                  {selectedProject.images.length > 1 && (
                    <span className="project-photo-total">
                      {selectedProject.images.length} photos
                    </span>
                  )}
                </div>
                <h2 id="project-modal-title" className="modern">
                  {selectedProject.name}
                </h2>
                <p className="project-modal-description">{selectedProject.description}</p>

                <div className="project-technologies">
                  {selectedProject.technologies.map((technology) => (
                    <span className="project-tech-tag" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <a
                  className="project-github-link"
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src="/github.png" alt="" />
                  View on GitHub
                </a>
              </div>
              </motion.section>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </ParallaxSection>
  )
}
