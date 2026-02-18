import { Card, CardContent } from "@/components/ui/card"
import { ChartColumn, Target, FileText, Sparkles } from "lucide-react"

function AnalysisPlaceholderCard() {
  return (
    <Card className="h-full backdrop-blur-sm bg-white/70 dark:bg-transparent border-slate-200/60 dark:border-slate-700/60 shadow-sm">

      <CardContent className="flex flex-col items-center justify-center h-full text-center p-8">

        {/* Icon Circle */}
        <div className="w-16 h-16 bg-blue-500/10 rounded-full 
                        flex items-center justify-center mb-4">
          <ChartColumn className="w-8 h-8 text-blue-500" />
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold mb-2">
          Ready for Analysis
        </h3>

        {/* Description */}
        <p className="text-muted-foreground mb-6 max-w-sm">
          Upload your resume and job description to get started with ATS analysis
        </p>

        {/* Feature Grid */}
        <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">

          <div className="flex items-center gap-2">
            <Target className="w-4 h-4" />
            ATS Scoring
          </div>

          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Keyword Analysis
          </div>

          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            AI Suggestions
          </div>

          <div className="flex items-center gap-2">
            <ChartColumn className="w-4 h-4" />
            Industry Insights
          </div>

        </div>

      </CardContent>
    </Card>
  )
}

export default AnalysisPlaceholderCard
