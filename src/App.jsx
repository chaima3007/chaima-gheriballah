import Navbar from "./components/organisms/Navbar.jsx";
import Hero from "./components/organisms/Hero.jsx";
import ProjectsSection from "./components/organisms/ProjectsSection.jsx";
import SkillsSection from "./components/organisms/SkillsSection.jsx";
import EducationSection from "./components/organisms/EducationSection.jsx";
import ContactSection from "./components/organisms/ContactSection.jsx";
import ExperienceSection from "./components/organisms/ExperienceSection.jsx";

function App() {
  return (
    <>
      <Navbar />


      
      <main className="pt-24">
              <Hero />
      <ProjectsSection />
      <SkillsSection />
      <EducationSection />
      <ContactSection />
      <ExperienceSection />
      </main>
    </>
  );
}

export default App;
