import { useState } from "react";

interface Experience {
  company: string;
  role: string;
}

interface Education {
  school: string;
  degree: string;
}

interface ResumeData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  wantedJobTitle: string;
  country: string;
  city: string;
  address: string;
  postCode: string;
  experience: Experience[];
  education: Education[];
  skills: string[];
  summary: string;
}

function ResumeForm() {
  const sections = ["Contacts", "Experience", "Education", "Skills", "Summary", "Finalize"];
  const [currentSection, setCurrentSection] = useState(0);

  const [formData, setFormData] = useState<ResumeData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    wantedJobTitle: "",
    country: "",
    city: "",
    address: "",
    postCode: "",
    experience: [{ company: "", role: "" }],
    education: [{ school: "", degree: "" }],
    skills: [""],
    summary: "",
  });

  const inputStyle =
    "w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500 transition-all";

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    index?: number,
    section?: "experience" | "education" | "skills",
    field?: string
  ) => {
    if (section !== undefined && typeof index === "number") {
      const updatedSection = [...formData[section]];

      if (section === "skills") {
        updatedSection[index] = e.target.value;
      } else {
        updatedSection[index] = {
          ...(updatedSection[index] || {}),
          [field || e.target.name]: e.target.value,
        };
      }

      setFormData({ ...formData, [section]: updatedSection });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  // Add new entry
  const addEntry = (section: "experience" | "education" | "skills") => {
    if (section === "skills") {
      setFormData({ ...formData, skills: [...formData.skills, ""] });
    } else if (section === "experience") {
      setFormData({ ...formData, experience: [...formData.experience, { company: "", role: "" }] });
    } else if (section === "education") {
      setFormData({ ...formData, education: [...formData.education, { school: "", degree: "" }] });
    }
  };

  // Remove entry
  const removeEntry = (section: "experience" | "education" | "skills", index: number) => {
    const updatedSection = [...formData[section]];
    updatedSection.splice(index, 1);
    setFormData({ ...formData, [section]: updatedSection });
  };

  const nextSection = () => setCurrentSection(Math.min(currentSection + 1, sections.length - 1));
  const prevSection = () => setCurrentSection(Math.max(currentSection - 1, 0));

  const handleSubmit = () => {
    alert("Resume Submitted:\n" + JSON.stringify(formData, null, 2));
  };

  return (
    <div className="max-w-3xl mx-auto p-6 mt-10 border rounded-2xl shadow-lg bg-white dark:bg-gray-800 transition-colors">
      <div className="flex items-center justify-between mb-6">
        {sections.map((section, idx) => (
          <div key={idx} className="flex-1">
            <div className="w-full h-2 mb-1 rounded bg-gray-300 dark:bg-gray-700">
              <div
                className={`h-2 rounded bg-blue-500 dark:bg-blue-400 transition-all duration-300`}
                style={{ width: idx <= currentSection ? "100%" : "0%" }}
              />
            </div>
            <p className="text-xs text-center text-gray-700 dark:text-gray-200">{section}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-6">
        {currentSection === 0 && (
          <div className="flex flex-col gap-6">
            <h2 className="text-xl md:text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-4">
              Personal Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col">
                <label>First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Enter first name"
                  className={inputStyle}
                />
              </div>
              <div className="flex flex-col">
                <label>Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Enter last name"
                  className={inputStyle}
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label>Desired Job Title</label>
              <input
                type="text"
                name="wantedJobTitle"
                value={formData.wantedJobTitle}
                onChange={handleChange}
                placeholder="e.g. Software Engineer"
                className={inputStyle}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. 305-123-4444"
                  className={inputStyle}
                />
              </div>
              <div className="flex flex-col">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. mail@example.com"
                  className={inputStyle}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col">
                <label>Country</label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  placeholder="USA"
                  className={inputStyle}
                />
              </div>
              <div className="flex flex-col">
                <label>City</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="New York"
                  className={inputStyle}
                />
              </div>
              <div className="flex flex-col md:col-span-2">
                <label>Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="123 Broadway Ave"
                  className={inputStyle}
                />
              </div>
              <div className="flex flex-col">
                <label>Post Code</label>
                <input
                  type="text"
                  name="postCode"
                  value={formData.postCode}
                  onChange={handleChange}
                  placeholder="10007"
                  className={inputStyle}
                />
              </div>
            </div>
          </div>
        )}

        {/* Section 1: Experience */}
        {currentSection === 1 && (
          <div className="flex flex-col gap-4">
            {formData.experience.map((exp, idx) => (
              <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                <div className="flex flex-col">
                  <label>Company</label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => handleChange(e, idx, "experience", "company")}
                    className={inputStyle}
                    placeholder="Company"
                  />
                </div>
                <div className="flex flex-col">
                  <label>Role</label>
                  <input
                    type="text"
                    value={exp.role}
                    onChange={(e) => handleChange(e, idx, "experience", "role")}
                    className={inputStyle}
                    placeholder="Role"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeEntry("experience", idx)}
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 md:col-span-2 w-fit"
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => addEntry("experience")}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 w-fit mt-2"
            >
              Add Experience
            </button>
          </div>
        )}

        {/* Section 2: Education */}
        {currentSection === 2 && (
          <div className="flex flex-col gap-4">
            {formData.education.map((edu, idx) => (
              <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                <div className="flex flex-col">
                  <label>School</label>
                  <input
                    type="text"
                    value={edu.school}
                    onChange={(e) => handleChange(e, idx, "education", "school")}
                    className={inputStyle}
                    placeholder="School"
                  />
                </div>
                <div className="flex flex-col">
                  <label>Degree</label>
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) => handleChange(e, idx, "education", "degree")}
                    className={inputStyle}
                    placeholder="Degree"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeEntry("education", idx)}
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 md:col-span-2 w-fit"
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => addEntry("education")}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 w-fit mt-2"
            >
              Add Education
            </button>
          </div>
        )}

        {/* Section 3: Skills */}
        {currentSection === 3 && (
          <div className="flex flex-col gap-4">
            {formData.skills.map((skill, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="text"
                  value={skill}
                  onChange={(e) => handleChange(e, idx, "skills")}
                  className={inputStyle}
                  placeholder="Skill"
                />
                <button
                  type="button"
                  onClick={() => removeEntry("skills", idx)}
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => addEntry("skills")}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 w-fit mt-2"
            >
              Add Skill
            </button>
          </div>
        )}

        {/* Section 4: Summary */}
        {currentSection === 4 && (
          <div className="flex flex-col gap-4">
            <label>Professional Summary</label>
            <textarea
              value={formData.summary}
              onChange={handleChange}
              name="summary"
              placeholder="Write your professional summary..."
              className={`${inputStyle} h-32 resize-none`}
            />
          </div>
        )}

        {/* Section 5: Finalize */}
        {currentSection === 5 && (
          <div className="text-center p-4 border rounded bg-green-50 dark:bg-green-900 text-green-700 dark:text-green-200">
            <h2 className="font-bold text-lg mb-2">Finalize Your Resume</h2>
            <p>Review all information and click submit when ready.</p>
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="mt-6 flex justify-between">
        {currentSection > 0 && (
          <button onClick={prevSection} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">
            Previous
          </button>
        )}
        {currentSection < sections.length - 1 ? (
          <button
            onClick={nextSection}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 ml-auto"
          >
            Next
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 ml-auto"
          >
            Submit
          </button>
        )}
      </div>
    </div>
  );
}

export default ResumeForm;
