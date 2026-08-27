import { Navbar } from './components/Navbar';
import { SideSocials } from './components/SideSocials';
import { SectionIndicator } from './components/SectionIndicator';
import { VerticalEmail } from './components/VerticalEmail';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { ContactForm } from './components/ContactForm';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function Home() {
  // Email parameter for vertical email rail
  const portfolioEmail = 'sampathchiluka046@gmail.com';

  return (
    <>
      <Navbar />
      <SideSocials />
      <SectionIndicator />
      <VerticalEmail email={portfolioEmail} />

      {/* Scrollable container starting below fixed header */}
      <main className="pt-16 md:pt-[72px]">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <ContactForm />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
