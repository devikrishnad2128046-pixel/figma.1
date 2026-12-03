import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Everything from "./components/Everything";
import FeaturesNew from "./components/FeaturesNew";
import ProcessSteps from "./components/ProcessSteps";
import BuiltToMake from "./components/BuiltToMake";
import ManageLaundry from "./components/ManageLaundry";
import Testimonials from "./components/Testimonials";
import Reviews from "./components/Reviews";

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
       <Reviews />
    </main>
  );
}