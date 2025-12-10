export default function EducationSection() {
  const diplomas = [
    {
      title: "Mastère Ingénierie Avancée du Logiciel",
      date: "2025 - 2027",
      school: "ISCOD — En ligne",
      desc: "Rythme : 4 jours en entreprise / 1 jour en formation (flexible).",
      color: "from-pink-500 to-purple-600",
    },
    {
      title: "Concepteur Développeur d'Application",
      date: "Depuis décembre 2024",
      school: "M2I FORMATION — Saint-Denis",
      desc: "Formation orientée pratique en développement d'applications.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Licence Ingénierie SI & Logiciel",
      date: "2021 - 2024",
      school: "Université Djillali Liabes — Algérie",
      desc: "Licence complète en systèmes d'information et développement.",
      color: "from-amber-500 to-red-500",
    },
  ];

  return (
    <section id="diplomes" className="py-28 bg-gray-50 dark:bg-gray-900">
      <h2 className="text-center text-4xl font-extrabold mb-16 text-gray-900 dark:text-white tracking-tight">
        Diplômes & Formations
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-6">
        {diplomas.map((d, i) => (
          <div
            key={i}
            className="
                group relative p-[2px] rounded-3xl
                bg-gradient-to-br shadow-xl
                transition-all duration-500
                hover:scale-105 hover:shadow-[0_0_30px_rgba(255,100,150,0.5)]
                hover:brightness-110
            "
            style={{
              backgroundImage: `linear-gradient(135deg, var(--tw-gradient-from), var(--tw-gradient-to))`,
            }}
          >
            <div className="
              rounded-3xl bg-white dark:bg-gray-800 p-7 h-full
              transition-all duration-500
              group-hover:bg-white/90 dark:group-hover:bg-gray-800/80
              backdrop-blur-xl
            ">
              {/* Titre */}
              <h3 className={`text-2xl font-bold bg-gradient-to-r ${d.color} text-transparent bg-clip-text`}>
                {d.title}
              </h3>

              {/* Date */}
              <p className="mt-3 text-gray-600 dark:text-gray-300 font-medium">
                {d.date}
              </p>

              {/* École */}
              <p className="mt-1 text-gray-800 dark:text-gray-200 font-semibold">
                {d.school}
              </p>

              {/* Description */}
              <p className="mt-4 text-gray-500 dark:text-gray-400 leading-relaxed">
                {d.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
