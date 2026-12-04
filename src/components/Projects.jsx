const images = import.meta.glob("../assets/projects/*", { eager: true })
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import "../index.css"
import { motion } from 'motion/react'
import { useNavigate } from 'react-router-dom'

const projects = [
    {
        name: "Spotless",
        tag: "Python, React, JavaScript, Spotify Web SDK",
        img: images["../assets/projects/spotless.png"].default,
        description: "A lightweight Spotify desktop client built with React and Python, Achieving better resource usage and startup times in comparison to the native desktop application.",
        github: "https://github.com/kevianchirchir/spotless",
        demo: null,
    },
    {
        name: "VOLT System Monitor",
        tag: "Python, React, JavaScript, SQL",
        img: images["../assets/projects/VOLT.png"].default,
        description: "Monitor your hardware in real time, explore system statistics, and keep an eye on the resources powering your machine — all from one centralized dashboard.",
        github: "https://github.com/kevianchirchir/Volt-System-Monitor",
        demo: null,
    },
    {
        name: "AppScope",
        tag: "Python, SQL", 
        img: images["../assets/projects/inprogress.png"].default,
        description: "A simple app to benchmark metrics against two different applications, providing key insights based off the performance measured by each app",
        github: "https://github.com/kevianchirchir/AppScope",
        demo: null,
    },
    {
        name: "Blob AI Chatbot 🤖",
        tag: "React • AI API (puter.js)",
        img: images["../assets/projects/blob.png"].default,
        description: "An AI-powered chatbot built with React, integrating API-based responses.",
        github: "https://github.com/kevianchirchir/Blob-Ai-Chatbot",
        demo: "https://kevianchirchir.github.io/Blob-Ai-Chatbot/",
    },
    {
        name: "My Portfolio",
        tag: "React • TailwindCSS • Motion • React Router • EmailJS API • SwiperJS",
        img: images["../assets/projects/portfolio.png"].default,
        description: "An animated and responsive portfolio built with React and TailwindCSS.",
        github: "https://github.com/kevianchirchir/Portfolio",
        demo: null,
    },

]

function Projects() {
    const navigate = useNavigate()

    const handleDemo = (demo) => {
        if (!demo) return
        if (demo === "unavailable") navigate("/unavailable")
        else window.open(demo, "_blank", "noreferrer")
    }

    return (
                <motion.div
                    className="
                        w-full flex flex-col items-center gap-5 px-1
                        pt-[calc(env(safe-area-inset-top)+1rem)]
                        pb-[calc(env(safe-area-inset-bottom)+1rem)] 
                    "
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
        >
            <motion.h2
                initial={{ opacity: 0, y: -20, rotate: -8, scale: 0.8 }}
                whileInView={{ opacity: 1, y: 0, rotate: -1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 260, damping: 10 }}
                whileHover={{ rotate: [-1, 3, -3, 1], scale: 1.05, transition: { duration: 0.4 } }}
                className="comic-btn transition-none border-2 rounded px-5 py-1.5 text-lg sm:text-2xl lg:text-3xl"
            >
                What I've been building
            </motion.h2>
        </motion.div>

            <Swiper
                spaceBetween={8}
                slidesPerView={1}
                grabCursor={true}
                modules={[Pagination]}
                pagination={{ clickable: true }}
                className="w-full max-w-4xl !pb-10"
                style={{
                    "--swiper-pagination-color": "#ffffff",
                    "--swiper-pagination-bullet-inactive-color": "#9ca3af",
                    "--swiper-pagination-bullet-inactive-opacity": "1"
                }}
            >
                {projects.map((project) => (
                    <SwiperSlide key={project.name} className="!h-auto p-2 pr-3 pb-3">
                        <div className="comic-panel flex flex-col md:flex-row w-full overflow-hidden">

                            <div className="w-full md:w-3/5 h-44 sm:h-52 md:h-80 overflow-hidden bg-none rounded-2xl">
                                <img src={project.img} alt={project.name} className="rounded-2xl shadow-3xl w-full h-full object-contain" />
                            </div>

                            <div className="flex flex-col gap-3 p-5 sm:p-6 md:p-8 flex-1">
                                <div>
                                    <span className="solid-bg border-2 bg-fuchsia-900 border-[#0b0418] rounded-full px-2.5 py-0.5 text-sm inline-block">
                                        {project.tag}
                                    </span>
                                    <h3 className="font-bold text-xl sm:text-2xl lg:text-3xl mt-2">
                                        {project.name}
                                    </h3>
                                </div>

                                <p className="text-base sm:text-lg leading-relaxed">{project.description}</p>

                                <div className="flex flex-wrap gap-3 mt-auto pt-2">
                                    <a
                                        href={project.github}
                                        target="_blank" rel="noreferrer"
                                        className="comic-btn bg-white text-black github-btn px-4 py-1.5 text-sm sm:text-base"
                                    >
                                        GitHub ↗
                                    </a>

                                    {project.demo && (
                                        <button
                                            onClick={() => handleDemo(project.demo)}
                                            className="comic-btn demo-btn bg-purple-500 text-white px-4 py-1.5 text-sm sm:text-base cursor-pointer"
                                        >
                                            Live demo ↗
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </motion.div>
    )
}

export default Projects
