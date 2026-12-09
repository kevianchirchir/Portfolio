import { Routes, Route } from "react-router-dom"

import Header from "./components/Header.jsx"
import Home from "./components/Home.jsx"
import Projects from "./components/Projects.jsx"
import About from "./components/About.jsx"
import Contact from "./components/Contact.jsx"

export default function App() {
  return (
    <>

      <Header className="sticky top-0 z-50" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

      </Routes>
    </>
  )
}

