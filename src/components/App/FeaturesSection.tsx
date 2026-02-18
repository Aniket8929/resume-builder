import { Brain, PenLine, Download } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Optimized Resumes",
    description:
      "Generate professional, keyword-rich resumes instantly using Gemini AI.",
    color: "violet",
  },
  {
    icon: PenLine,
    title: "Modern Templates",
    description:
      "Choose from clean, ATS-friendly templates built for tech roles.",
    color: "green",
  },
  {
    icon: Download,
    title: "Cloud Storage",
    description:
      "Securely store and manage all your resumes online, accessible anytime.",
    color: "orange",
  },
];

function FeaturesSection() {
  return (
    <div className="bg-gray-50 dark:bg-transparent py-20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-col-reverse md:flex-row items-center gap-16">
          <img
            className="max-w-2xl w-full rounded-xl shadow-lg"
            alt="Feature Preview"
            src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/features/group-image-1.png"
          />

          <div className="space-y-6 w-full">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={index}
                  className="p-6 flex gap-4 rounded-2xl border 
                             border-gray-200 dark:border-gray-700 
                             hover:shadow-2xl transition-all duration-300 
                             bg-white dark:bg-transparent cursor-pointer"
                >
                  <Icon
                    size={32}
                    className={`text-${feature.color}-500 dark:text-${feature.color}-400`}
                  />

                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 max-w-md">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </div>
  );
}

export default FeaturesSection;
