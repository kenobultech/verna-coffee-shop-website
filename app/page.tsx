import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero"; 
import Bestsellers from "@/components/BestSellers";
import Heritage from "@/components/Heritage";
import Testimonials from "@/components/Testmonials";   
import FAQ from "@/components/FAQ";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="w-full min-h-screen">
      <Navbar />
      
      {/* Hero usually doesn't need an ID, it's at the top */}
      <Hero />
      
      <section id="bestsellers">
        <Bestsellers />
      </section>

      {/* Heritage is your "About" section */}
      <section id="about">
        <Heritage />
      </section>

      <section id="testimonials">
        <Testimonials />
      </section>

      <section id="faq">
        <FAQ />
      </section>

      <section id="contact">
        <Newsletter />
      </section>

      <Footer />
    </main>
  );
}