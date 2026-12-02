import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";

export default function App() {
  return (
    <main className="w-full min-h-screen bg-white">

      <Navbar />

      <Hero />

      <Features />

    </main>
  );
}