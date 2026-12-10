import { motion } from "motion/react"
import { useEffect, useState } from "react"

const pages = [
    { label: "Home", id: "home" },
    { label: "Stack", id: "tech-stack"},
    { label: "Projects", id: "projects" },
    { label: "About", id: "about" },
    { label: "Contact", id: "contact" },
    
]

function Header({ scrollRef, onNavigate }) {
    const [activeSection, setActiveSection] = useState("home")

    useEffect(() => {
        let frameId
        const updateActiveSection = () => {
            cancelAnimationFrame(frameId)
            frameId = requestAnimationFrame(() => {
                const viewportMiddle = window.innerWidth / 2
                const current = pages.find(({ id }) => {
                    const section = document.getElementById(id)
                    if (!section) return false
                    const bounds = section.getBoundingClientRect()
                    return bounds.left <= viewportMiddle && bounds.right > viewportMiddle
                })

                if (current) setActiveSection(current.id)
            })
        }

        const scrollContainer = scrollRef.current
        if (!scrollContainer) return undefined

        scrollContainer.addEventListener("scroll", updateActiveSection, { passive: true })
        updateActiveSection()

        return () => {
            cancelAnimationFrame(frameId)
            scrollContainer.removeEventListener("scroll", updateActiveSection)
        }
    }, [scrollRef])

    return (
        <header className="mobile-safe-header fixed inset-x-0 top-0 z-50 flex justify-center px-1 sm:px-4">
            <motion.nav
                aria-label="Main navigation"
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="modern flex max-w-full items-center rounded-full border border-white/15 bg-stone-800/75 p-1.5 text-white shadow-xl shadow-stone-950/15 backdrop-blur-lg sm:scale-x-125 sm:scale-y-110 sm:p-2.5"
            >
                <ul className="flex items-center gap-0 sm:gap-1.5">
                    {pages.map(({ label, id }) => (
                        <li key={id}>
                            <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}>
                                <a
                                    href={`#${id}`}
                                    onClick={(event) => onNavigate(event, id)}
                                    aria-current={activeSection === id ? "location" : undefined}
                                    className={`block rounded-full px-2 py-2 text-sm font-medium transition-colors
                                        ${activeSection === id ? "bg-white/15 text-white" : "text-stone-300 hover:bg-white/10 hover:text-white"}
                                        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300
                                        sm:px-6 sm:py-3 sm:text-lg`}
                                >
                                    {label}
                                </a>
                            </motion.div>
                        </li>
                    ))}
                </ul>
            </motion.nav>
        </header>
    )
}

export default Header;
