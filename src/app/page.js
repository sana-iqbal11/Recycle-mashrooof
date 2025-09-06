import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import ContactUs from "./components/ContactUs";
export default function Home() {
  return (
    <>
      <Navbar />
      {/* Your other components will go here */}
      <Hero />
      <About />
      <Services />
      <Gallery/>
      <ContactUs/>
    </>
  );
}
