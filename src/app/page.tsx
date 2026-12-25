import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import About from "@/components/about/About";
import HookPull from "@/components/hook/HookPull";
import ServicesArea from "@/components/service-area/ServicesArea";
import Footer from "@/components/layout/Footer";
import Testimonial from "@/components/testimonial/Testimonials";
import Services from "@/components/service/Services";
import Contact from "@/components/contact/Contact";

export default function Home(){
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <ServicesArea />
      {/* <HookPull>
      
      </HookPull> */}
      <Services />
      <Contact/>
      <Testimonial/>
      <Footer />
    </main>
  );
}