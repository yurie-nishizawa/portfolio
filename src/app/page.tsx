import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Career from "@/components/Career";
import Works from "@/components/Works";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Career />
        <Works />
        <Contact />
      </main>
    </>
  );
}
