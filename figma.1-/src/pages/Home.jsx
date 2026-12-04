import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Everything from "../components/Everything";
import FeaturesNew from "../components/FeaturesNew";
import ProcessSteps from "../components/ProcessSteps";
import BuiltToMake from "../components/BuiltToMake";
import ManageLaundry from "../components/ManageLaundry";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import FinalCTA from "../components/FinalCTA";
import ContactFooter from "../components/ContactFooter";

export default function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Everything />
      <FeaturesNew />
      <ProcessSteps />
       <BuiltToMake />
       <ManageLaundry />
       <Testimonials />
       <FAQ />
       <FinalCTA />
       <ContactFooter />
       
    </main>
  );
}