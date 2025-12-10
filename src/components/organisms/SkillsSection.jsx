import { useState } from "react";

export default function SkillsSection() {
  const categories = {
    "Frontend / Web": [
      { name: "React", icon: "/icons/react.svg" },
      { name: "TypeScript", icon: "/icons/typescript.svg" },
      { name: "JavaScript", icon: "/icons/javascript.svg" },
      { name: "Tailwind CSS", icon: "/icons/tailwind.svg" },
      { name: "Bootstrap", icon: "/icons/bootstrap.svg" },
    ],
    "Backend / Serveur": [
      { name: "Symfony", icon: "/icons/symfony.svg" },
      { name: "Laravel", icon: "/icons/laravel.svg" },
      { name: "Java / Spring Boot", icon: "/icons/spring.svg" },
      { name: "Appwrite", icon: "/icons/appwrite.svg" },
      { name: "C", icon: "/icons/c.svg" },
    ],
    "Bases de données & DevOps": [
      { name: "MySQL", icon: "/icons/mysql.svg" },
      { name: "MongoDB", icon: "/icons/mongodb.svg" },
      { name: "Docker", icon: "/icons/docker.svg" },
      { name: "CI/CD", icon: "/icons/githubactions.svg" },
    ],
    "Conception & Outils": [
      { name: "Git / GitHub", icon: "/icons/github.svg" },
      { name: "Figma", icon: "/icons/figma.svg" },
      { name: "Canva", icon: "/icons/canva.svg" },
      { name: "Modélisation UML", icon: "/icons/uml.svg" },
      { name: "Scrum / Kanban", icon: "/icons/kanban.svg" },
      
    ],
  };

  const [activeTab, setActiveTab] = useState("Frontend / Web");

  return (
    <section id="skills" className="py-24 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-5xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-pink-500 mb-14 font-outfit">
          Mes Compétences
        </h2>

        {/* Onglets */}
        <div className="flex justify-center flex-wrap gap-4 mb-14">
          {Object.keys(categories).map((cat) => (
            <button
              key={cat}
              className={`px-4 py-2 rounded-full font-medium transition-all
              ${cat === activeTab
                ? "bg-pink-500 text-white shadow-lg"
                : "bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 shadow"}
              `}
              onClick={() => setActiveTab(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Icônes skills */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-8 place-items-center">
          {categories[activeTab].map((s) => (
            <div key={s.name} className="flex flex-col items-center group">

              {/* Nom au-dessus */}
              <span className="mb-3 text-sm font-semibold text-gray-900 dark:text-gray-100">
                {s.name}
              </span>

              {/* Icone ronde avec bordure animée */}
              <div className="
                relative w-20 h-20 rounded-full p-[3px]
                bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400
              ">

                {/* Bordure qui tourne au hover */}
                <div className="
                  absolute inset-0 rounded-full
                  bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400
                  opacity-0 group-hover:opacity-100
                  animate-spin-slow
                  transition-all duration-500
                "></div>

                {/* Cercle intérieur */}
                <div className="
                  relative w-full h-full rounded-full bg-white dark:bg-gray-800 
                  flex items-center justify-center
                  group-hover:shadow-[0_0_20px_rgba(255,100,150,0.9)]
                  transition-all duration-300
                ">
                  <img
                    src={s.icon}
                    alt={s.name}
                    className="
                      w-10 h-10 transition-transform duration-300
                      group-hover:scale-125
                    "
                  />
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
