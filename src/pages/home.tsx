import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Work } from "@/components/Work";
import { Process } from "@/components/Process";
import { Skills } from "@/components/Skills";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative bg-[#080810] min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Work />
      <Process />
      <Skills />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
