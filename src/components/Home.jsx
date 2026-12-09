
import { motion } from "motion/react"


function Home() {
    return (

        <div className="-mt-24 flex min-h-screen w-full flex-col items-center justify-center sm:-mt-28 bg-taupe-500 text-white">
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
                user focused technical solutions.
            </motion.p>
        </div>
    )
}
export default Home