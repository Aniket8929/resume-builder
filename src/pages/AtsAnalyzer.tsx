import AnalysisPlaceholderCard from "@/components/App/AnalysisPlaceholderCard"
import Analyzer from "@/components/App/Analyzer"
import UploadAnalyzerCard from "@/components/App/UploadAnalyzerCard"

function AtsAnalyzer() {
  return (
    <div className="min-h-screen bg-background">
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <Analyzer />
        </div>
      </section>

     <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">

            <UploadAnalyzerCard />

            <AnalysisPlaceholderCard />

          </div>

        </div>
      </section>

    </div>
  )
}

export default AtsAnalyzer
