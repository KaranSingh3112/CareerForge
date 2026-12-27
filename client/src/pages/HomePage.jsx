import CalltoActions from "../components/CalltoActions.jsx";
import FeatureCard from "../components/FeatureCard.jsx";
import Footer from "../components/Footer.jsx";
import Hero from "../components/Hero.jsx";
import HowItWorks from "../components/HowItWorks.jsx";
import Navbar from "../components/Navbar.jsx";

const features = [
  { title: "Resume analysis", description: "See the skills your resume shows." },
  { title: "Skill gaps", description: "Find what your target role needs." },
  { title: "Roadmap", description: "Get a learning plan that fits you." },
  { title: "Progress tracking", description: "Track your progress throughout your learning."},
];

function HomePage() {
  return (
    <>
      <Navbar />
      <main id="top" className="min-h-screen px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <Hero />
          <HowItWorks />
          <h2 id="features" className="mt-16 text-center text-3xl font-bold">Features</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {features.map((feature) => (
              <FeatureCard
                key={feature.title}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
          <CalltoActions />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default HomePage;