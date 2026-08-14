import { About } from "./components/About.jsx";
import { Capabilities } from "./components/Capabilities.jsx";
import { Contact } from "./components/Contact.jsx";
import { Hero } from "./components/Hero.jsx";
import { SelectedWork } from "./components/SelectedWork.jsx";
import { SiteHeader } from "./components/SiteHeader.jsx";
import { portfolioContent } from "./content.js";
import { useScrollProgress } from "./hooks/useScrollProgress.js";
import { useScrollReveal } from "./hooks/useScrollReveal.js";

export function App() {
  const { identity, navigation, hero, about, metrics, projects, capabilities, contact } =
    portfolioContent;
  useScrollReveal();
  useScrollProgress();

  return (
    <div className="site">
      <SiteHeader identity={identity} navigation={navigation} />
      <main>
        <Hero identity={identity} hero={hero} />
        <About identity={identity} about={about} metrics={metrics} />
        <SelectedWork projects={projects} />
        <Capabilities capabilities={capabilities} />
      </main>
      <Contact identity={identity} contact={contact} />
      <div className="scroll-progress" aria-hidden="true">
        <span />
      </div>
    </div>
  );
}
