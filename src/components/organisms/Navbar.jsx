import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Mail } from "lucide-react";

// Improved Button atom — animated, accessible, composable
export function Button({ children, className = "", onClick, ariaLabel, as = "button", href, ...props }) {
  const Comp = as === "a" ? "a" : "button";

  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 3.2, repeat: Infinity, repeatType: "loop", ease: "easeInOut" }}
      className={`inline-flex items-center relative ${className}`}
    >
      {/* subtle glow behind the button */}
      <span
        aria-hidden
        className="absolute -inset-0.5 rounded-full blur-xl opacity-30 bg-gradient-to-r from-pink-400 to-purple-500"
        style={{ zIndex: 0 }}
      />

      <Comp
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        className={`relative z-10 inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-semibold shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-pink-300/40 transition-transform transform hover:scale-105 active:scale-95 ${
          as === "a" ? "cursor-pointer" : ""
        }`}
        {...props}
      >
        <Mail size={16} aria-hidden />
        <span>{children}</span>
      </Comp>
    </motion.div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#hero");
  const menuRef = useRef(null);

  const links = [
    { label: "Présentation", href: "#hero" },
    { label: "Projets", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Diplômes", href: "#diplomes" },
    { label: "Contact", href: "#contact" },
    { label: "Experiences", href: "#experiences" },
  ];

  const centerLinks = links.filter((l) => l.label.toLowerCase() !== "contact");

  // close menu on Escape or outside click
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setOpen(false);
    }

    function onClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
    }

    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClickOutside);
    };
  }, []);

  // simple scroll-spy to highlight active section
  useEffect(() => {
    const ids = links.map((l) => l.href.replace("#", ""));

    function onScroll() {
      let current = "#hero";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 120) current = `#${id}`;
      }
      setActive(current);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // framer motion variants for menu and items
  const menuVariants = {
    closed: { opacity: 0, y: -10, pointerEvents: "none" },
    open: { opacity: 1, y: 0, pointerEvents: "auto" },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -6 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <header className="fixed top-4 left-0 w-full z-50 px-4">
      <nav
        className="mx-auto max-w-6xl backdrop-blur-md bg-white/60 dark:bg-gray-900/60 border border-white/30 dark:border-gray-800/30 rounded-2xl shadow-md">
        <div className="container mx-auto grid grid-cols-[auto_1fr_auto] items-center gap-4 py-4 px-6">
          {/* Left: logo */}
          <div className="flex items-center">
            <a href="#hero" className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 rounded">
              <motion.span
                initial={{ scale: 0.98 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6 }}
                className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500"
              >
                Chaima
              </motion.span>
              <span className="sr-only">Aller à l'accueil</span>
            </a>
          </div>

          {/* Center: links */}
          <ul className="hidden md:flex justify-center gap-8 text-base font-medium font-outfit">
            {centerLinks.map((l) => {
              const isActive = active === l.href;
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className={`relative inline-block py-1 px-1 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 rounded ${
                      isActive ? "text-pink-500" : "text-gray-700 dark:text-gray-200"
                    }`}
                  >
                    <motion.span
                      whileHover={{ y: -4, scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="block"
                    >
                      {l.label}
                    </motion.span>

                    {/* animated underline */}
                    <span
                      className={`absolute left-0 -bottom-1 h-[3px] bg-gradient-to-r from-pink-400 to-purple-500 rounded-full transition-all duration-350 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right: CTA + mobile */}
          <div className="flex items-center justify-end gap-4">
            <div className="hidden md:flex items-center gap-3">
              <a href="#contact" aria-label="Contactez-moi">
                <Button as="a" href="#contact" ariaLabel="Contactez-moi" className="" />
              </a>
            </div>

            {/* hamburger */}
            <button
              className="md:hidden p-2 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300"
              onClick={() => setOpen((s) => !s)}
              aria-expanded={open}
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              ref={menuRef}
              initial="closed"
              animate="open"
              exit="closed"
              variants={menuVariants}
              transition={{ duration: 0.22 }}
              className="md:hidden px-4 pb-6"
            >
              <motion.div
                initial="hidden"
                animate="show"
                exit="hidden"
                transition={{ staggerChildren: 0.06 }}
                className="flex flex-col gap-3 bg-white dark:bg-gray-900/95 p-4 rounded-xl shadow-lg"
              >
                {links.map((l) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    variants={itemVariants}
                    className="block py-2 px-2 rounded hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    {l.label}
                  </motion.a>
                ))}

                <div className="pt-3 border-t border-gray-100 dark:border-gray-800 mt-2 flex flex-col gap-2">
                  <a href="#contact" onClick={() => setOpen(false)}>
                    <Button as="a" href="#contact" ariaLabel="Contactez-moi" className="w-full justify-center" />
                  </a>
                  <a href="/cv.pdf" onClick={() => setOpen(false)}>
                    <button className="w-full px-4 py-2 rounded-2xl border border-gray-200 dark:border-gray-700 text-sm font-medium">Voir CV</button>
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
