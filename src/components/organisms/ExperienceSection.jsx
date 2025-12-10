import { useState, useEffect, useRef } from "react";

const experiences = [
    {
    title: "Développeuse Laravel (PHP) chez Innovqube",
    duration: "3 mois",
    location: "France",
    description:
      "Travail en équipe pour développer une application PMS, gérer plusieurs tâches et participer à l'amélioration et à la correction des bugs.",
  },
  {
    title: "Vendeuse en pharmacie",
    duration: "6 mois",
    location: "Algérie",
    description:
      "Vendre les médicaments et les ordonnances, gérer le stock de pharmacie et l'utilisation du logiciel de gestion de stock et de vente.",
  },

];

export default function ExperienceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);

  const handleScroll = () => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const scrollPos = -rect.top;

    const step = window.innerHeight * 0.8;
    const index = Math.min(
      experiences.length - 1,
      Math.max(0, Math.floor(scrollPos / step))
    );

    setActiveIndex(index);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // calc initial index
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    // Section large pour permettre le scroll (hauteur totale proportionnelle au nb d'exp)
    <section
      id="experiences"
      ref={containerRef}
      className="relative bg-gray-50 dark:bg-gray-900"
      style={{ height: `${experiences.length * 120}vh` }}
    >
      {/* == Sticky container: prend toute la hauteur de l'écran et reste fixe pendant le scroll == */}
      <div className="sticky top-0 h-screen flex items-center z-30">
        {/* centre le contenu horizontalement et limite la largeur */}
        <div className="max-w-5xl mx-auto flex items-center justify-center gap-20 px-6 w-full">
          
          {/* === Timeline FIXE (à gauche) === */}
          <div className="relative h-72 flex flex-col items-center justify-between">
            <div className="absolute left-1/2 -translate-x-1/2 w-1 h-full bg-gray-300 dark:bg-gray-700 rounded-full"></div>

            {experiences.map((_, i) => (
              <div
                key={i}
                className={`w-5 h-5 rounded-full relative z-10 transition-all duration-500 ${
                  i === activeIndex
                    ? "bg-pink-500 shadow-[0_0_25px_rgba(255,100,150,0.9)] scale-125"
                    : "bg-white border-2 border-gray-400 dark:border-gray-600"
                }`}
              ></div>
            ))}
          </div>

          {/* === Bloc central fixe : titre + cartes (les cartes changent d'état) === */}
          <div className="flex-1 flex flex-col items-center">
            {/* TITRE — placé dans le bloc sticky pour rester centré et fixe */}
            <h2 className="text-4xl font-bold text-center text-pink-500 font-outfit mb-8">
              Mon Expérience
            </h2>

            {/* Cartes qui défilent visuellement (absolues) */}
            <div className="relative w-full h-96 flex items-center justify-center">
              {experiences.map((exp, i) => {
                const isActive = i === activeIndex;

                return (
                  <div
                    key={i}
                    className={`absolute w-full transition-all duration-700 ${
                      isActive
                        ? "opacity-100 translate-y-0 scale-100 z-20"
                        : i < activeIndex
                        ? "opacity-0 -translate-y-32 scale-95 z-10"
                        : "opacity-0 translate-y-32 scale-95 z-10"
                    }`}
                  >
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-xl border border-gray-200 dark:border-gray-700">
                      <h3 className="text-2xl font-bold text-pink-500 mb-2 font-outfit">
                        {exp.title}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                        {exp.duration} — {exp.location}
                      </p>
                      <p className="text-gray-700 dark:text-gray-200 leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
