import { useState } from "react"
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { FileText, Upload, ArrowRight } from "lucide-react"

function UploadAnalyzerCard() {
    const [resume, setResume] = useState("")
    const [jobDescription, setJobDescription] = useState("")
    const [fileName, setFileName] = useState("")

    const isDisabled = !resume || !jobDescription

    return (
        <Card className="h-full backdrop-blur-sm bg-white/70 dark:bg-transparent border-slate-200/60 dark:border-slate-700/60 shadow-sm">

            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                    <FileText className="w-5 h-5 text-blue-500" />
                    Upload and Analyze
                </CardTitle>

                <CardDescription>
                    Provide your resume and target job details for comprehensive ATS analysis
                </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">

                <div className="space-y-3">
                    <Label>Resume Content *</Label>
                    <div>
                        <input
                            type="file"
                            accept=".txt,.pdf,.rtf"
                            id="resume-upload"
                            className="hidden"
                            onChange={(e) => {
                                const file = e.target.files?.[0]
                                if (file) setFileName(file.name)
                            }}
                        />

                        <Label
                            htmlFor="resume-upload"
                            className="flex items-center gap-2 px-4 py-2 border border-dashed 
                         rounded-lg cursor-pointer hover:bg-slate-50 
                         dark:hover:bg-slate-800 transition-colors"
                        >
                            <Upload className="w-4 h-4" />
                            {fileName ? fileName : "Upload Resume (TXT/PDF/RTF)"}
                        </Label>
                    </div>

                    <div className="text-center text-sm text-muted-foreground">
                        or
                    </div>

                    <Textarea
                        placeholder="Paste your resume content here..."
                        className="min-h-[120px] resize-none"
                        value={resume}
                        onChange={(e) => setResume(e.target.value)}
                    />
                </div>

                <div className="space-y-2">
                    <Label>Job Description *</Label>
                    <Textarea
                        placeholder="Paste the full job description here..."
                        className="min-h-[120px] resize-none"
                        value={jobDescription}
                        onChange={(e) => setJobDescription(e.target.value)}
                    />
                </div>

                <Button
                    disabled={isDisabled}
                    className="w-full bg-linear-to-r from-blue-500 to-blue-600 
                     hover:from-blue-600 hover:to-blue-700 text-white"
                >
                    Analyze ATS Compatibility
                    <ArrowRight className="ml-2 w-4 h-4" />
                </Button>

            </CardContent>
        </Card>
    )
}

export default UploadAnalyzerCard
