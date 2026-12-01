import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CapabilitiesSection from './components/CapabilitiesSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import CredentialsSection from './components/CredentialsSection';
import ContactFooterSection from './components/ContactFooterSection';
import { CONTENT } from './data/portfolioData';

export default function App() {
  const [lang, setLang] = useState('en');
  const copy = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="min-h-screen bg-[#4C1D95] text-white">
      <Navbar lang={lang} onToggleLang={setLang} copy={copy.nav} />
      <main>
        <HeroSection copy={copy.hero} />
        <CapabilitiesSection copy={copy.capabilities} />
        <ProjectsSection copy={copy.projects} />
        <ExperienceSection copy={copy.experience} />
        <CredentialsSection copy={copy.credentials} />
      </main>
      <ContactFooterSection copy={copy.contact} />
    </div>
  );
}
