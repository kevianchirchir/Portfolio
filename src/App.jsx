import { Routes, Route, useLocation } from "react-router-dom"

import Header from "./components/Header.jsx"
import Home from "./components/Home.jsx"
import Projects from "./components/Projects.jsx"
import About from "./components/About.jsx"
import Contact from "./components/Contact.jsx"
import { useState, useEffect} from "react"
export default function App() {
  const [currentPage, setCurrentPage] = useState("")
  const location = useLocation()

  useEffect(() => {
    const path = location.pathname

    if (path === "/") {
      setCurrentPage("home")
    } else {
      setCurrentPage(path.substring(1))
    }
  }, [location.pathname])

  return (
    <>

      <Header currentPage={currentPage}/>
      <main className="pt-24 sm:pt-28">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </>
  )
}

