import { Link } from "react-router-dom";
import { FilePen, FileText, ArrowRight } from "lucide-react";

function CTASection() {
  return (
    <div className="py-20 bg-white dark:bg-transparent relative">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <div className="group relative overflow-hidden border border-gray-200 dark:border-gray-800 
                        rounded-3xl bg-gray-50/50 dark:bg-gray-900/50 
                        transition-all duration-500">
          <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 
                          opacity-0 group-hover:opacity-100 
                          bg-linear-to-t from-blue-500/10 to-blue-300/20 
                          blur-[6em] rounded-full 
                          transition-all duration-700 
                          w-40 md:w-96 h-80 md:h-96 rotate-12">
          </div>
          <FilePen
            size={80}
            className="absolute bottom-6 right-6 opacity-10 group-hover:opacity-20 transition"
          />

          <FileText
            size={80}
            className="absolute top-6 left-6 opacity-10 group-hover:opacity-20 transition"
          />

          <div className="relative z-10 p-8 md:p-16 flex flex-col items-center">

            <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 mb-6">
      
            </div>

            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="bg-linear-to-b from-gray-900 to-gray-500 
                               dark:from-white dark:to-gray-400 
                               bg-clip-text text-transparent">
                Ready to build your perfect resume?
              </span>
            </h2>

            <p className="text-lg text-gray-600 dark:text-gray-400 
                          mb-10 max-w-2xl">
              Join thousands of professionals who have landed their dream
              jobs with AI-optimized resumes.
            </p>

            <Link
              to="/builder"
              className="inline-flex items-center gap-2 
                         bg-linear-to-r from-blue-600 to-blue-500 
                         hover:from-blue-700 hover:to-blue-600 
                         text-white font-semibold text-lg 
                         px-8 py-4 rounded-xl shadow-lg 
                         transition-all duration-300"
            >
              Start Building Now
              <ArrowRight className="h-5 w-5" />
            </Link>

          </div>
        </div>

      </div>
    </div>
  );
}

export default CTASection;
