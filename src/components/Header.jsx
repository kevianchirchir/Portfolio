import { motion } from "motion/react"
import { NavLink } from "react-router-dom"

const pages = [
    { label: "Home", to: "/" },
    { label: "Projects", to: "/projects" },
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" },
]

function Header() {
    return (
        <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-2 pt-3 sm:px-4">
            <motion.nav
                aria-label="Main navigation"
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="modern flex max-w-full items-center rounded-full border border-white/15 bg-stone-800/75 p-2 sm:scale-x-125 sm:scale-y-110 sm:p-2.5 text-white shadow-xl shadow-stone-950/15 backdrop-blur-lg"
            >
                <ul className="flex items-center gap-0.5 sm:gap-1.5">
                    {pages.map(({ label, to }) => (
                        <li key={to}>
                            <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}>
                                <NavLink
                                    to={to}
                                    end={to === "/"}
                                    className={({ isActive }) =>
                                        `block rounded-full px-2.5 py-2.5 text-base font-medium transition-colors
                                        ${isActive ? "bg-white/15 text-white" : "text-stone-300 hover:bg-white/10 hover:text-white"}
                                        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300
                                        sm:px-6 sm:py-3 sm:text-lg`
                                    }
                                >
                                    {label}
                                </NavLink>
                            </motion.div>
                        </li>
                    ))}
                </ul>
            </motion.nav>
        </header>
    )
}

export default Header;
