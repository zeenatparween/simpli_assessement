import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Clients from "@/components/clients";
import Pixelgrade from "@/components/Pixelgrade";
import Stats from "@/components/Stats";
import FooterDesign from "@/components/FooterDesign";
import Testimonial from "@/components/Testimonial";
import Blog from "@/components/Blog";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero/>
      <Clients/>
      <Pixelgrade/>
      <Stats/>
      <FooterDesign/>
      <Testimonial/>
      <Blog/>
      <CTA/>
      <Footer/>
    </main>
  );
}