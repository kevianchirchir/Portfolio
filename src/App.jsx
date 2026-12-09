import { AnimatePresence, motion } from "motion/react"
import { Routes, Route, useLocation } from "react-router-dom"

import Header from "./components/Header.jsx"
import Home from "./components/Home.jsx"
import Projects from "./components/Projects.jsx"
import About from "./components/About.jsx"
import Contact from "./components/Contact.jsx"

export default function App() {
  const location = useLocation()

  return (
    <div className="stone-taupe-background hide-scrollbar">
      <Header />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={location.pathname}
          className="pt-24 sm:pt-28"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
    </div>
  )
}

