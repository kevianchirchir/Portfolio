
import { motion } from "motion/react"
import { Link } from "react-router-dom"
import StackIcon from "tech-stack-icons";


const techStack = [
    {
        name: "Python",
        img: <StackIcon name="python" />
    },
    {
        name: "React",
        img: <StackIcon name="react" className="size-full" />
    },
    {
        name: "C#",
        img: <StackIcon name="c#" />
    },

    {
        name: "SQLite",
        img: <StackIcon name="sqlite" />
    },
    {
        name: "mySQL",
        img: <StackIcon name="mysql" className="bg-white/30 p-2 rounded" />
    },
    {
        name: "JavaScript",
        img: <StackIcon name="js" />
    },
    {
        name: "HTML",
        img: <StackIcon name="html5" />
    },
    {
        name: "CSS",
        img: <StackIcon name="css3" />
    },

    {
        name: "Vite",
        img: <StackIcon name="vitejs" />
    },
    {
        name: "Tailwind CSS",
        img: <StackIcon name="tailwindcss" />
    },
    {
        name: "React Router",
        img: <StackIcon name="reactrouter" />
    },
    {
        name: "Motion",
        img: <StackIcon name="motion" />
    },
    {
        name: "Electron",
        img: <StackIcon name="electron" />
    },
    {
        name: "Azure",
        img: <StackIcon name="azure" />
    }

];

function Home() {
    return (
        <div className="hide-scrollbar -mt-24 h-screen snap-y snap-mandatory overflow-y-auto overscroll-y-contain scroll-smooth stone-taupe-background text-white sm:-mt-28">
            <section className="relative flex min-h-screen w-full snap-start snap-always flex-col items-center justify-center">
                <motion.h1
                    className="fancy text-8xl text-shadow-lg text-shadow-black/40"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    Hello
                </motion.h1>
                <motion.h2
                    className="modern mt-10 text-5xl text-shadow-lg text-shadow-black/40"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.75, ease: "easeOut" }}
                >
                    I'm Kevian
                </motion.h2>
                <motion.p
                    className="modern mt-6 max-w-3xl px-6 text-center text-lg leading-relaxed text-white/90 text-shadow-sm text-shadow-black/30 sm:text-2xl"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 1.5, ease: "easeOut" }}
                >
                    Aspiring Full-Stack Software Engineer creating innovative,
                    user-focused technical solutions.
                </motion.p>
                <motion.div
                    className="mt-8 flex items-center gap-6"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 2.15, ease: "easeOut" }}
                >
                    <a
                        href="https://github.com/kevianchirchir"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub"
                    >
                        <img
                            src="/github.png"
                            alt=""
                            className="size-12 rounded-xl bg-stone-800/75 p-2 shadow-lg shadow-black/40 transition-transform hover:scale-110 sm:size-14"
                        />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/kevian-chirchir-06a583300/"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="LinkedIn"
                    >
                        <img
                            src="/linkedin.png"
                            alt=""
                            className="size-12 rounded-xl bg-stone-800/75 p-2 shadow-lg shadow-black/40 transition-transform hover:scale-110 sm:size-14"
                        />
                    </a>
                </motion.div>
                <motion.a
                    href="#tech-stack"
                    aria-label="Scroll down to the tech stack"
                    className="absolute bottom-8 flex flex-col items-center gap-2 text-sm font-medium uppercase tracking-[0.2em] text-white/85 transition-colors hover:text-white"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 2.5 }}
                >
                    <span>Tech Stack</span>
                    <motion.span
                        aria-hidden="true"
                        className="text-2xl"
                        animate={{ y: [0, 7, 0] }}
                        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                    >
                        ↓
                    </motion.span>
                </motion.a>
            </section>

            {/*SECOND CARD: Tech Stack*/}
            <section
                id="tech-stack"
                className="flex min-h-screen snap-start snap-always scroll-mt-28 items-center justify-center px-5 py-20"
            >
                <motion.div
                    className="flex w-full max-w-4xl flex-col items-center rounded-3xl border border-white/15 bg-stone-950/40 p-8 text-center shadow-2xl shadow-black/30 backdrop-blur-md sm:p-12"
                    initial={{ opacity: 0, y: 48 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                >
                    <h2 className="modern text-center text-4xl text-shadow-lg text-shadow-black/40 sm:text-5xl">
                        My Tech Stack
                    </h2>
                    <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {techStack.map((technology) => (
                            <li
                                key={technology.name}
                                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-5 text-center font-medium shadow-lg shadow-black/20"
                            >
                                {technology.img && (
                                    <div className="mx-auto mb-3 flex size-10 items-center justify-center">
                                        {typeof technology.img === "string" ? (
                                            <img
                                                src={technology.img}
                                                alt=""
                                                className="size-full object-contain"
                                            />
                                        ) : (
                                            technology.img
                                        )}
                                    </div>
                                )}
                                <span>{technology.name}</span>
                            </li>
                        ))}
                    </ul>
                    <Link
                        to="/projects"
                        className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-stone-950 shadow-lg shadow-black/30 transition-all hover:-translate-y-0.5 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                        View My Projects
                        <span aria-hidden="true">→</span>
                    </Link>
                </motion.div>
            </section>
        </div>
    )
}
export default Home