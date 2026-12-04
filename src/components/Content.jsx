import { Typewriter } from "react-simple-typewriter";
import { motion, useMotionValue, MotionConfig } from "motion/react"
import StackIcon from "tech-stack-icons";
import { useState, useEffect, useRef } from "react";
import About from "./About"
import Contact from "./Contact"
import Projects from "./Projects"
import Background from "./Background"
import linkedin from "/linkedin.svg"
import github from "/github.svg"

const icons = [
    "tailwindcss", "react", "java", "azure", "css3",
    "electron", "python", "html5", "git",
    "github", "supabase", "sqlite", "js",
    "mysql", "typescript", "powershell", "reactrouter"
];

const iconLabels = {
    tailwindcss: "Tailwind CSS",
    react: "React",
    java: "Java",
    azure: "Azure",
    css3: "CSS3",
    electron: "Electron",
    python: "Python",
    html5: "HTML5",
    git: "Git",
    github: "GitHub",
    supabase: "Supabase",
    sqlite: "SQLite",
    js: "JavaScript",
    mysql: "MySQL",
    typescript: "TypeScript",
    powershell: "PowerShell",
    reactrouter: "React Router",
};

const iconLinks = {
    tailwindcss: "https://tailwindcss.com",
    react: "https://react.dev",
    java: "https://www.java.com",
    azure: "https://azure.microsoft.com",
    css3: "https://developer.mozilla.org/en-US/docs/Web/CSS",
    electron: "https://www.electronjs.org",
    python: "https://www.python.org",
    html5: "https://developer.mozilla.org/en-US/docs/Web/HTML",
    git: "https://git-scm.com",
    github: "https://github.com",
    supabase: "https://supabase.com",
    sqlite: "https://sqlite.org",
    js: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    mysql: "https://www.mysql.com",
    typescript: "https://www.typescriptlang.org",
    powershell: "https://learn.microsoft.com/en-us/powershell/",
    reactrouter: "https://reactrouter.com/"
};

function Content({ modeSelected, setMenuSelected }) {
    const x = useMotionValue(0)
    const bg = "bg-[#1a0b33] text-white duration-500"
    const containerRef = useRef(null)
    const innerRef = useRef(null)
    const [limit, setLimit] = useState(-1050)

    // Match the page and browser bar to the fixed dark mode.
    useEffect(() => {
        const color = "#1a0b33"
        document.documentElement.style.backgroundColor = color
        document.body.style.backgroundColor = color
        let meta = document.querySelector('meta[name="theme-color"]')
        if (!meta) {
            meta = document.createElement("meta")
            meta.name = "theme-color"
            document.head.appendChild(meta)
        }
        meta.setAttribute("content", color)
    }, [])

    useEffect(() => {
        const calculate = () => {
            if (containerRef.current && innerRef.current) {
                setLimit(-(innerRef.current.scrollWidth - containerRef.current.offsetWidth))
            }
        }
        const t = setTimeout(calculate, 100)
        window.addEventListener("resize", calculate)
        return () => { clearTimeout(t); window.removeEventListener("resize", calculate) }
    }, [])

    return (
        <MotionConfig reducedMotion="user">
        <div data-mode={modeSelected} className="hide-scrollbar font-comic overscroll-y-contain fixed inset-0 w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth">

            {/* HOME */}
            <motion.section
                onViewportEnter={() => setMenuSelected("home")}
                viewport={{ amount: 0.6 }}
                id="home"
                className={`${bg} relative w-full min-h-full flex flex-col items-center justify-center snap-start px-4 pt-20 pb-6 overflow-hidden transition-colors`}
            >
                <Background />

                {/* Hero: speech bubble */}
                <div className="relative z-10 flex flex-col items-center text-center">
                    <motion.div
                        initial={{ scale: 0.6, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        transition={{ type: "spring", stiffness: 180, damping: 12, delay: 0.3 }}
                    >
                        {/* float loop */}
                        <motion.div
                            animate={{ y: [0, -14, 0], rotate: [-1.5, 1, -1.5] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            className="comic-panel relative px-6 sm:px-10 py-5 sm:py-7"
                        >
                            <h1 className="text-3xl sm:text-5xl font-bold min-h-[1.3em]">
                                <Typewriter
                                    words={["Hi, I'm Kevian!"]}
                                    loop={1}
                                    cursor
                                    cursorStyle="|"
                                    typeSpeed={50}
                                    deleteSpeed={100}
                                    delaySpeed={1000}
                                />
                            </h1>
                            <div className="absolute -bottom-[14px] left-1/2 -translate-x-1/2 w-6 h-6 rotate-45 bg-white border-r-[3px] border-b-[3px] border-[#0b0418]" />
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.7 }}
                        className="flex flex-col items-center gap-3 mt-8"
                    >
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-xs sm:text-sm text-center">
                            <motion.span animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }} className="comic-btn px-3 py-1 -rotate-2">Computer Programming @ Fanshawe</motion.span>
                            <motion.span animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 3.8, ease: "easeInOut", delay: 0.6 }} className="comic-btn px-3 py-1 rotate-1">Software Engineer</motion.span>
                        </div>

                        <div className="flex items-center gap-4 mt-1">
                            <motion.a
                                href="https://www.linkedin.com/in/kevian-chirchir-06a583300/"
                                target="_blank" rel="noreferrer"
                                aria-label="LinkedIn"
                                whileHover={{ rotate: -8, scale: 1.1 }}
                                className="comic-btn social w-11 h-11 bg-white flex items-center justify-center overflow-hidden"
                            >
                                <img src={linkedin} alt="" className="w-full h-full" />
                            </motion.a>
                            <motion.a
                                href="https://github.com/kevianchirchir"
                                target="_blank" rel="noreferrer"
                                aria-label="GitHub"
                                whileHover={{ rotate: 8, scale: 1.1 }}
                                className="comic-btn social w-11 h-11 bg-white flex items-center justify-center overflow-hidden"
                            >
                                <img src={github} alt="" className="w-full h-full" />
                            </motion.a>
                        </div>
                    </motion.div>

                    {/* Tech stack */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9, duration: 0.4 }}
                        className="flex flex-col items-center gap-2 mt-8 w-full"
                    >
                        <motion.span animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 1 }} className="comic-btn px-3 py-0.5 text-sm rotate-1">My tech stack</motion.span>

                        <div ref={containerRef} className="comic-panel w-4/5 max-w-[18rem] sm:w-full sm:max-w-xl overflow-hidden p-2 sm:p-3 border-3 rounded-2xl !shadow-[4px_4px_0_#1a1033]">
                            <motion.div
                                ref={innerRef}
                                className="flex gap-3 sm:gap-4 w-max cursor-grab active:cursor-grabbing"
                                drag="x"
                                dragConstraints={{ left: limit, right: 0 }}
                                style={{ x }}
                            >
                                {icons.map((icon, i) => (
                                    <div key={icon} className="flex shrink-0 flex-col items-center gap-1">
                                        <motion.a
                                            href={iconLinks[icon]}
                                            target="_blank" rel="noreferrer"
                                            aria-label={iconLabels[icon]}
                                            className="comic-btn bg-[#ffffff] w-10 h-10 sm:w-13 sm:h-13 shrink-0 flex items-center justify-center !rounded-xl"
                                            whileHover={{ scale: 1.18, rotate: i % 2 ? 8 : -8, y: -4 }}
                                            transition={{ type: "spring", stiffness: 400, damping: 14 }}
                                        >
                                            <StackIcon name={icon} className="w-5 h-5 sm:w-7 sm:h-7" />
                                        </motion.a>
                                        <span className="text-[10px] sm:text-xs font-semibold whitespace-nowrap text-white">
                                            {iconLabels[icon]}
                                        </span>
                                    </div>
                                ))}
                            </motion.div>
                        </div>
                        <p className="solid-bg text-xs font-bold p-1 rounded-full">← drag to explore →</p>
                    </motion.div>
                </div>
            </motion.section>

            {/* ABOUT */}
            <About themeClass={bg} setMenuSelected={setMenuSelected} />

            {/* PROJECTS */}
            <motion.section
                onViewportEnter={() => setMenuSelected("projects")}
                viewport={{ amount: 0.6 }}
                id="projects"
                className={`relative overflow-hidden flex-col transition-colors w-full min-h-full flex items-center justify-center snap-start ${bg} px-4 pt-16`}
            >
                <Background />
                <div className="relative z-10 w-full flex justify-center"><Projects /></div>
            </motion.section>

            {/* CONTACT */}
            <motion.section
                onViewportEnter={() => setMenuSelected("contact")}
                viewport={{ amount: 0.6 }}
                id="contact"
                className={`relative transition-colors w-full min-h-full flex items-center justify-center snap-start ${bg} px-4 py-10 pt-16`}
            >
                <Background />
                <div className="relative z-10 w-full"><Contact /></div>
            </motion.section>
        </div>
        </MotionConfig>
    );
}

export default Content;
