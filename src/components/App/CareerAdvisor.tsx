import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface CareerResult {
  career: string;
  reason: string;
  companies: string[];
  roadmap: string[];
}

function CareerAdvisor() {
  const [query, setQuery] = React.useState<string>("");
  const [result, setResult] = React.useState<CareerResult | null>(null);
  const [open, setOpen] = React.useState<boolean>(false);

  const handleSuggest = () => {
    if (!query.trim()) return;

    const fakeResult: CareerResult = {
      career: "Frontend Developer",
      reason: "You seem interested in UI and JavaScript.",
      companies: ["Google", "Razorpay", "Zomato"],
      roadmap: [
        "Learn React deeply",
        "Build 3 portfolio projects",
        "Practice DSA basics",
        "Start applying",
      ],
    };

    setResult(fakeResult);
    setOpen(true);
    setQuery("");
  };

  return (
    <div className="py-24 bg-gray-50 dark:bg-transparent  transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-6 text-center">

        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white">
          AI Career Advisor
        </h2>

        <p className="text-gray-600 dark:text-gray-300 mb-10 max-w-xl mx-auto">
          Tell us your interests and skills, and get a personalized career roadmap.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <input
            type="text"
            placeholder="Enter your skills or interests..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 w-full sm:w-96
                       focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white transition"
          />

          <button
            onClick={handleSuggest}
            className="px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 dark:hover:bg-blue-500
                       transition font-medium shadow-lg"
          >
            Get Suggestion
          </button>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl text-left max-h-[80vh] overflow-y-auto p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
          {result && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl font-semibold text-gray-900 dark:text-white">
                  🎯 Suggested Career: {result.career}
                </DialogTitle>
                <DialogDescription className="mt-2 text-gray-600 dark:text-gray-300">
                  {result.reason}
                </DialogDescription>
              </DialogHeader>

              <div className="mt-6 space-y-6">
                <div>
                  <h4 className="font-semibold text-lg text-gray-900 dark:text-white">
                    🏢 Suggested Companies
                  </h4>
                  <ul className="list-disc ml-6 mt-2 space-y-1 text-gray-700 dark:text-gray-200">
                    {result.companies.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-lg text-gray-900 dark:text-white">
                    🛣 Roadmap
                  </h4>
                  <ol className="list-decimal ml-6 mt-2 space-y-1 text-gray-700 dark:text-gray-200">
                    {result.roadmap.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default CareerAdvisor;
