import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Metrics from "@/components/Metrics";
import Partners from "@/components/Partners";
import TikToks from "@/components/TikToks";
import About from "@/components/About";
import Partnerships from "@/components/Partnerships";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About — Get the Check Podcast",
  description:
    "Learn more about Anika, Maya, and Priya — the hosts of Get the Check Podcast.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Metrics />
        <Partners />
        <TikToks />
        <About />
        <Partnerships />
      </main>
      <Footer />
    </>
  );
}
