import { Navbar } from "../components/Navbar";
import{ NovaBackground } from "@/components/NovaBackground";
import { PrimeDisplay } from "../components/PrimeDisplay";
import { AboutSection } from "../components/AboutSection";
import { SkillSection } from "../components/SkillSection";
import { ProjectSection } from "../components/ProjectSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";


export const Home =()=>{
    // Fades in every element tagged with the `reveal` class as it scrolls into view
    useScrollReveal();

    return <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        {/* Skip link: first focusable element on the page, visible only while focused */}
        <a
            href="#main"
            className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-primary px-5 py-2.5 font-medium text-primary-foreground transition-transform duration-200 focus:translate-y-0 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
        >
            Skip to content
        </a>

        {/*Background theme */}
        <NovaBackground/>

        {/*Navbar (contains the theme toggle)*/}
        <Navbar />

        {/*Main content  */}
        <main id="main" tabIndex={-1} className="focus:outline-none">
            <PrimeDisplay />
            <AboutSection />
            <SkillSection />
            <ProjectSection/>
            <ContactSection/>
        </main>

        {/* Footer */}
        <Footer/>
    </div>
};