import { Link } from "react-router-dom";
import CareerAdvisor from "./CareerAdvisor";
import CTASection from "./CTASection";
import FeaturesSection from "./FeaturesSection";

function HeroSection() {
  return (
    <section className="py-20 bg-white dark:bg-[#030303] text-center">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          <span className="block text-gray-900 dark:text-white">
            Automate Resume Tailoring
          </span>
          <span className="block bg-linear-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            with Generative AI
          </span>
        </h1>

        <p className="mt-6 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Create world-class resumes with AI optimization and professional templates. 
          Boost your chances of landing interviews with optimized ATS-friendly resumes.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/build-resume"
            className="px-8 py-4 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 dark:hover:bg-blue-500 transition shadow-lg"
          >
            Build Resume →
          </Link>

          <Link
            to="/ats-analyzer"
            className="px-8 py-4 rounded-xl border border-blue-500 text-blue-600 font-semibold hover:bg-blue-50 dark:text-blue-400 dark:border-blue-400 dark:hover:bg-gray-800 transition shadow"
          >
            Analyze ATS Score
          </Link>
        </div>

        <div className="mt-16">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            Trusted by professionals at
          </p>

          <div className="flex flex-wrap justify-center gap-8 text-gray-400 dark:text-gray-300 font-semibold">
            <span>Google</span>
            <span>Microsoft</span>
            <span>Amazon</span>
            <span>Meta</span>
            <span>Apple</span>
          </div>
        </div>
      </div>

      <div className="mt-20">
        <CareerAdvisor />
      </div>
      <div className="mt-20">
        <FeaturesSection />
      </div>
      <div className="mt-20">
        <CTASection />
      </div>
    </section>
  );
}

export default HeroSection;
