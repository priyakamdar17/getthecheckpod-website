import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Metrics from "@/components/Metrics";
import FindUs from "@/components/FindUs";
import Partners from "@/components/Partners";
import About from "@/components/About";
import Partnerships from "@/components/Partnerships";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Metrics />
        <FindUs />
        <Partners />
        <About />
        <Partnerships />
      </main>
      <Footer />
    </>
  );
}
