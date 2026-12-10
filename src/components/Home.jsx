import { motion } from "motion/react";
import StackIcon from "tech-stack-icons";
import ParallaxSection from "./ParallaxSection.jsx";

const techStack = [
  {
    name: "Python",
    img: <StackIcon name="python" />,
  },
  {
    name: "React",
    img: <StackIcon name="react" className="size-full" />,
  },
  {
    name: "C#",
    img: <StackIcon name="c#" />,
  },

  {
    name: "SQLite",
    img: <StackIcon name="sqlite" />,
  },
  {
    name: "mySQL",
    img: <StackIcon name="mysql" className="bg-white/30 p-2 rounded" />,
  },
  {
    name: "JavaScript",
    img: <StackIcon name="js" />,
  },
  {
    name: "HTML",
    img: <StackIcon name="html5" />,
  },
  {
    name: "CSS",
    img: <StackIcon name="css3" />,
  },

  {
    name: "Vite",
    img: <StackIcon name="vitejs" />,
  },
  {
    name: "Tailwind CSS",
    img: <StackIcon name="tailwindcss" />,
  },
  {
    name: "React Router",
    img: <StackIcon name="reactrouter" />,
  },
  {
    name: "Motion",
    img: <StackIcon name="motion" />,
  },
  {
    name: "Electron",
    img: <StackIcon name="electron" />,
  },
  {
    name: "Azure",
    img: <StackIcon name="azure" />,
  },
  {
    name: "GitHub",
    img: <StackIcon name="github" />,
  },
  {
    name: "Git",
    img: <StackIcon name="git" />
  }
];

function Home({ onNavigate }) {
  return (
    <>
      <ParallaxSection
        id="home"
        contentClassName="items-center justify-center px-4 pt-14 text-center sm:pt-24"
      >
        <motion.h1
          className="fancy text-5xl text-shadow-lg text-shadow-black/40 sm:text-8xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Hello
        </motion.h1>
        <motion.h2
          className="modern mt-5 text-3xl text-shadow-lg text-shadow-black/40 sm:mt-10 sm:text-5xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.75, ease: "easeOut" }}
        >
          I'm Kevian
        </motion.h2>
        <motion.p
          className="modern mt-4 max-w-3xl px-4 text-center text-base leading-relaxed text-white/90 text-shadow-sm text-shadow-black/30 sm:mt-6 sm:px-6 sm:text-2xl"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.5, ease: "easeOut" }}
        >
          Aspiring Full-Stack Software Engineer creating innovative,
          user-focused technical solutions.
        </motion.p>
        <motion.div
          className="mt-6 flex items-center gap-4 sm:mt-8 sm:gap-6"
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
              className="size-10 rounded-xl bg-stone-800/75 p-2 shadow-lg shadow-black/40 transition-transform hover:scale-110 sm:size-14"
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
              className="size-10 rounded-xl bg-stone-800/75 p-2 shadow-lg shadow-black/40 transition-transform hover:scale-110 sm:size-14"
            />
          </a>
          <a
            href="mailto:kevianchirchirbiz@gmail.com"
            aria-label="Email Kevian"
            className="flex size-10 items-center justify-center rounded-xl bg-stone-800/75 p-2 text-white shadow-lg shadow-black/40 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:size-14"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-full"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
          </a>
        </motion.div>
        <motion.a
          href="#tech-stack"
          onClick={(event) => onNavigate(event, "tech-stack")}
          aria-label="Scroll right to the tech stack"
          className="absolute bottom-4 flex flex-col items-center gap-1 text-xs font-medium uppercase tracking-[0.16em] text-white/85 transition-colors hover:text-white sm:bottom-8 sm:gap-2 sm:text-sm sm:tracking-[0.2em]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 2.5 }}
        >
          <p className="modern">keep scrolling to explore :3</p>
          <motion.span
            aria-hidden="true"
            className="text-xl sm:text-2xl"
            animate={{ x: [0, 7, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          >
            →
          </motion.span>
        </motion.a>
      </ParallaxSection>

      <ParallaxSection
        id="tech-stack"
        contentClassName="items-center justify-center px-3 py-3 sm:px-6 sm:py-12"
      >
        <motion.div
          className="flex w-full max-w-3xl flex-col items-center rounded-3xl border border-white/15 bg-stone-950/40 p-3 text-center shadow-2xl shadow-black/30 backdrop-blur-md sm:p-8"
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h2           className="modern text-center text-2xl text-shadow-lg text-shadow-black/40 sm:text-4xl">
            My Tech Stack
          </h2>
          <ul className="mt-3 grid w-full grid-cols-3 gap-1 sm:mt-6 sm:grid-cols-4 sm:gap-4">
            {techStack.map((technology) => (
              <li
                key={technology.name}
                className="flex flex-col items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/5 px-1.5 py-2 text-center text-[0.7rem] font-medium shadow-lg shadow-black/20 transition-colors hover:bg-white/10 sm:gap-2 sm:px-3 sm:py-3 sm:text-sm"
              >
                {technology.img && (
                  <div className="flex size-6 items-center justify-center sm:size-9">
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
          <a
            href="#projects"
            onClick={(event) => onNavigate(event, "projects")}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-stone-950 shadow-lg shadow-black/30 transition-all hover:-translate-y-0.5 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:mt-6 sm:px-6 sm:py-3 sm:text-base"
          >
            View My Projects
            <span aria-hidden="true">→</span>
          </a>
        </motion.div>
      </ParallaxSection>
    </>
  );
}
export default Home;
