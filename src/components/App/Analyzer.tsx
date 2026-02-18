import { Sparkles, Target, ChartColumn } from "lucide-react";

function Analyzer() {
  return (
    <section className="bg-white dark:bg-transparent">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 border border-blue-500/20 rounded-full px-4 py-2 mb-6">
          <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
            Powered by GenAI & RAG Pipeline
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold bg-linear-to-r 
                       from-slate-900 via-blue-800 to-indigo-800 
                       dark:from-slate-100 dark:via-blue-200 dark:to-indigo-200 
                       bg-clip-text text-transparent mb-6">
          ATS Resume Analyzer
        </h1>

        <p className="text-xl text-slate-600 dark:text-slate-400 
                      max-w-3xl mx-auto mb-8">
          Get instant ATS compatibility scores and optimization suggestions 
          using advanced AI analysis. Upload your resume and job description 
          to discover how to beat the ATS systems.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6 
                        text-sm text-slate-500 dark:text-slate-400">

          <div className="flex items-center gap-2">
            <Target className="w-4 h-4" />
            Real-time Scoring
          </div>

          <div className="flex items-center gap-2">
            <ChartColumn className="w-4 h-4" />
            Keyword Analysis
          </div>

          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            AI Suggestions
          </div>

        </div>

      </div>
    </section>
  );
}

export default Analyzer;
