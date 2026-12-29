import Certification from "@/components/Certification";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Journey from "@/components/Journey";
import RecentProjects from "@/components/RecentProjects";
import Skills from "@/components/Skills";
import ThemeToggle from "@/components/ThemeToggle";
import { FloatingNav } from "@/components/UI/FloatingNav";
import { navItems } from "@/data";

export default function Home() {
  return (
    <main className="relative bg-background flex justify-center items-center flex-col overflow-clip mx-auto sm:px-10 px-5">
      <div className="max-w-7xl w-full">
        <FloatingNav navItems={navItems} />
        <ThemeToggle />
        <Hero />
        <Journey />
        <RecentProjects />
        <Certification />
        <Experience />
        <Skills />
        <Footer />
      </div>
    </main>
  );
}
