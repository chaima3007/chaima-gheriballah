import React from "react";
import { motion } from "framer-motion";
import { Linkedin, Github, Mail, FileText } from "lucide-react";
import Button from "../atoms/Button";

// Animation variants (plus sobres)
const container = {
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.06, when: "beforeChildren" },
  },
};

const item = {
  hidden: { opacity: 0, y: 4 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section id="hero" className="min-h-[80vh] flex items-center px-14 py-20">
      <div className="w-full max-w-6xl mx-auto rounded-2xl p-8 md:p-14 shadow-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 flex flex-col md:flex-row items-center gap-12">

        {/* Avatar block (plus pro, sans glow, sans zoom excessif) */}
        <motion.div
          className="relative flex-shrink-0"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.img
            src="avatar.jpg"
            alt="Chaima — développeuse web"
            className="w-48 h-48 md:w-56 md:h-56 rounded-full object-cover shadow-md border border-gray-200 dark:border-gray-700"
            initial={{ scale: 1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.25 }}
          />
        </motion.div>


        {/* Text content (plus professionnel, couleurs sobres) */}
        <motion.div className="flex-1" variants={container} initial="hidden" animate="show">
          <motion.h1
            variants={item}
            className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white leading-snug"
          >
            Bonjour, je suis <span className="text-violet-600 dark:text-violet-400">Chaima</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-4 text-lg text-gray-700 dark:text-gray-300 max-w-2xl leading-relaxed"
          >
            Développeuse web spécialisée en <strong>React</strong>, <strong>Symfony</strong> & <strong>Laravel</strong>.
            Je crée des interfaces modernes, performantes et centrées sur l'expérience utilisateur.
          </motion.p>


          {/* CTA row (design professionnel) */}
          <motion.div variants={item} className="mt-6 flex flex-wrap items-center gap-3">
            <Button as="a" href="#contact" ariaLabel="Contactez-moi" className="bg-violet-600 text-white hover:bg-violet-700">
              Contactez-moi
            </Button>

            <a href="/chaima cv.pdf" target="_blank" rel="noreferrer" className="inline-block">
              <button
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              >
                <FileText size={16} /> Voir CV
              </button>
            </a>
          </motion.div>


          {/* Social icons — style sobre et professionnel */}
          <motion.div variants={item} className="mt-6 flex items-center gap-4">
            <motion.a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              whileHover={{ y: -3 }}
              className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              <Linkedin size={22} className="text-gray-700 dark:text-gray-300" />
            </motion.a>

            <motion.a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              whileHover={{ y: -3 }}
              className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              <Github size={22} className="text-gray-700 dark:text-gray-300" />
            </motion.a>

            <motion.a
              href="mailto:chaimagehriballah@gmail.com"
              aria-label="Envoyer un email"
              whileHover={{ y: -3 }}
              className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              <Mail size={22} className="text-gray-700 dark:text-gray-300" />
            </motion.a>

            <motion.a
              href="/chaima cv.pdf"
              target="_blank"
              rel="noreferrer"
              aria-label="Télécharger le CV"
              whileHover={{ y: -3 }}
              className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              <FileText size={22} className="text-gray-700 dark:text-gray-300" />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}