import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Play } from "lucide-react";
import Button from "../atoms/Button";



const projects = [
  {
    title: "MiniGénie",
    image: "/projet1-1.png",
    video: "https://drive.google.com/file/d/1VfpjZgQO9-b2zb61kDLATWTfdgE9JywV/preview",
    description:
      "Une courte description du projet. Ce projet met en avant mes compétences en développement web.",
    media: [
      "/projet1-1.png",
      "/projet1-2.png",
      "/projet1-3.png",
      "/projet1-4.png",
    ],
    tags: ["React", "UI", "Animation"],
  },
  {
    title: "Blush flowers",
    image: "/projet2-1.png",
    description:
      "Une courte description du projet pour présenter les fonctionnalités principales.",
    media: ["/projet2-1.png", "/projet2-2.png", "/projet2-3.png", "/projet2-4.png"],
    tags: ["Symfony", "E-commerce"],
  },
  {
    title: "Pendu",
    image: "/projet3-1.png",
    description: "Encore un projet démontrant mes capacités en frontend et backend.",
    media: ["/projet3-1.png", "/projet3-2.png", "/projet3-3.png"],
    tags: ["Jeu", "VanillaJS"],
  },
];

const modalVariants = {
  hidden: { opacity: 0, scale: 0.97 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.2 } },
};

export default function ProjectsSection() {
  const [modal, setModal] = useState(null);
  const [mainImageIndex, setMainImageIndex] = useState(0);

  const listRef = useRef(null);
  const thumbsRef = useRef(null);
  const closeBtnRef = useRef(null);
  const [touchStartX, setTouchStartX] = useState(null);

  const scrollByPage = (dir = "right") => {
    const el = listRef.current;
    if (!el) return;
    const amount = Math.round(el.clientWidth * 0.6);
    el.scrollBy({ left: dir === "right" ? amount : -amount, behavior: "smooth" });
  };

  const openModal = (project) => {
    let fullMedia = [];
    if (project.video) fullMedia = ["VIDEO", ...project.media];
    else fullMedia = [...project.media];
    setModal({ ...project, fullMedia });
    setMainImageIndex(0);
  };

  const closeModal = () => setModal(null);
  const [playVideo, setPlayVideo] = useState(false);
  useEffect(() => {
    setPlayVideo(false);
  }, [mainImageIndex, modal]);


  // clavier navigation
  useEffect(() => {
    const onKey = (e) => {
      if (!modal) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") {
        setMainImageIndex((i) => Math.min(i + 1, modal.fullMedia.length - 1));
      }
      if (e.key === "ArrowLeft") {
        setMainImageIndex((i) => Math.max(i - 1, 0));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modal]);

  useEffect(() => {
    if (modal) closeBtnRef.current?.focus();
  }, [modal]);

  useEffect(() => {
    document.body.style.overflow = modal ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [modal]);

  const onTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };
  const onTouchEnd = (e) => {
    if (touchStartX == null) return;
    const delta = e.changedTouches[0].clientX - touchStartX;
    const threshold = 50;
    if (delta > threshold) setMainImageIndex((i) => Math.max(i - 1, 0));
    if (delta < -threshold) setMainImageIndex((i) => Math.min(i + 1, modal.fullMedia.length - 1));
    setTouchStartX(null);
  };

  return (
    // motion.section avec whileInView pour animer à chaque entrée dans le viewport (once: false => se déclenche à chaque passage)
    <motion.section
      id="projects"
      className="py-20 px-4"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <h2 className="text-4xl font-bold text-center mb-8">Mes Projets</h2>

      <div className="relative max-w-7xl mx-auto">
        {/* BOUTONS SCROLL */}
        <button
          onClick={() => scrollByPage("left")}
          className="absolute -left-2 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow z-20"
          aria-label="Précédent"
        >
          <ChevronLeft />
        </button>

        <button
          onClick={() => scrollByPage("right")}
          className="absolute -right-2 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow z-20"
          aria-label="Suivant"
        >
          <ChevronRight />
        </button>

        <div ref={listRef} className="overflow-x-auto no-scrollbar">
          <div className="grid gap-8 py-6 px-6 md:grid-cols-3 auto-cols-max">
            {projects.map((p) => (
              <article
                key={p.title}
                className="bg-white rounded-2xl shadow-lg border overflow-hidden cursor-pointer hover:-translate-y-2 transition"
                onClick={() => openModal(p)}
              >
                <div className="w-full h-48 md:h-56">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="text-sm text-gray-600 mt-2">{p.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {modal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => e.target === e.currentTarget && closeModal()}
          >
            {/* Fenêtre modal : taille fixe mais responsive */}
            <motion.div
              className="bg-white rounded-2xl shadow-2xl w-[900px] max-w-[95vw] h-[90vh] mx-auto overflow-hidden flex flex-col"
              variants={modalVariants}
              initial="hidden"
              animate="show"
              exit="hidden"
            >
              <div className="relative flex-1 flex flex-col">
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 bg-white p-2 rounded-full shadow z-10"
                  ref={closeBtnRef}
                  aria-label="Fermer"
                >
                  <X />
                </button>

                {/* MEDIA : zone fixée en hauteur pour garantir une fenêtre fixe */}
                <div
                  className="w-full bg-black flex items-center justify-center h-[48%] md:h-[60%]"
                  onTouchStart={onTouchStart}
                  onTouchEnd={onTouchEnd}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={mainImageIndex}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.25 }}
                      className="w-full flex items-center justify-center"
                    >
                      {modal.fullMedia[mainImageIndex] === "VIDEO" ? (
                        (() => {
                          // transforme automatiquement ton lien Drive en /preview si c'est un lien Drive
                          const getDrivePreview = (url) => {
                            if (!url) return url;
                            try {
                              if (url.includes("drive.google.com")) {
                                // accepte plusieurs formats : /file/d/ID/view?... ou /uc?export=download&id=ID
                                if (url.includes("/view")) return url.replace("/view?usp=drive_link", "/preview").replace("/view?usp=sharing","/preview");
                                if (url.includes("/file/d/")) return url.replace("/view?usp=drive_link", "/preview");
                              }
                            } catch (e) {}
                            return url;
                          };

                          const previewUrl = getDrivePreview(modal.video);
                          // poster: on peut utiliser la première image des media ou une image dédiée
                          const poster = modal.media && modal.media[0] ? modal.media[0] : "/avatar.jpg";

                          return (
                            <div className="relative w-full" style={{ paddingTop: "56.25%" /* 16:9 */ }}>
                              {/* Poster + bouton play */}
                              {!playVideo ? (
                                <button
                                  onClick={() => setPlayVideo(true)}
                                  className="absolute inset-0 flex items-center justify-center bg-black"
                                  aria-label="Lire la vidéo"
                                >
                                  <img
                                    src={poster}
                                    alt="video poster"
                                    className="absolute inset-0 w-full h-full object-cover"
                                  />
                                  <div className="relative z-10 flex items-center justify-center p-3 rounded-full bg-white/90">
                                    <Play className="w-6 h-6" />
                                  </div>
                                </button>
                              ) : (
                                <>
                                  {/* iframe responsive */}
                                  <iframe
                                    src={previewUrl}
                                    title="Video preview"
                                    className="absolute inset-0 w-full h-full"
                                    frameBorder="0"
                                    allow="autoplay; encrypted-media; fullscreen"
                                    allowFullScreen
                                  />
                                  {/* fallback link */}
                                  <a
                                    href={modal.video}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="absolute right-3 top-3 z-20 text-xs bg-white/80 px-2 py-1 rounded"
                                  >
                                    Ouvrir dans Drive
                                  </a>
                                </>
                              )}
                            </div>
                          );
                        })()
                      ) : (
                        <img
                          src={modal.fullMedia[mainImageIndex]}
                          className="max-h-full max-w-full object-contain"
                          alt="media"
                        />
                      )}

                    </motion.div>
                  </AnimatePresence>

                  {/* NAVIGATION */}
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-auto">
                      <button
                        onClick={() => setMainImageIndex((i) => Math.max(i - 1, 0))}
                        className="p-2 rounded-full bg-white/80"
                        aria-label="Image précédente"
                      >
                        <ChevronLeft />
                      </button>
                    </div>

                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-auto">
                      <button
                        onClick={() => setMainImageIndex((i) => Math.min(i + 1, modal.fullMedia.length - 1))}
                        className="p-2 rounded-full bg-white/80"
                        aria-label="Image suivante"
                      >
                        <ChevronRight />
                      </button>
                    </div>
                  </div>
                </div>

                {/* THUMBNAILS */}
                <div ref={thumbsRef} className="mt-4 flex gap-3 overflow-x-auto no-scrollbar px-6 py-2">
                  {modal.fullMedia.map((m, i) => (
                    <button
                      key={i}
                      onClick={() => setMainImageIndex(i)}
                      className={`rounded-md overflow-hidden border ${
                        i === mainImageIndex ? "ring-4 ring-violet-300" : "border-gray-300"
                      }`}
                      style={{ width: 120, height: 80 }}
                      aria-label={`Voir média ${i + 1}`}
                    >
                      {m === "VIDEO" ? (
                        <video
                          src={modal.video}
                          className="w-full h-full object-cover"
                          playsInline
                          muted
                          loop
                        />
                      ) : (
                        <img src={m} className="w-full h-full object-cover" />
                      )}
                    </button>
                  ))}
                </div>

                {/* DESCRIPTION SOUS MEDIA */}
                <div className="p-6 text-center">
                  <h3 className="text-2xl font-bold mb-3">{modal.title}</h3>
                  <p className="text-gray-700 max-w-3xl mx-auto">{modal.description}</p>

                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {modal.tags?.map((t) => (
                      <span key={t} className="text-xs px-2 py-1 bg-gray-200 rounded-md">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
