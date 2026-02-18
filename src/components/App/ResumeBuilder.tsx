import { Trash } from "lucide-react";
import { useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";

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
  experience: { company: string; role: string }[];
  education: { school: string; degree: string }[];
  skills: string[];
  summary: string;
}

function ResumeBuilder() {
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

  const resumeRef = useRef<HTMLDivElement>(null);

  // ✅ PRINT FUNCTION
  const handlePrint = useReactToPrint({
    contentRef: resumeRef,
    documentTitle: `${formData.firstName}_Resume`,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    index?: number,
    section?: "experience" | "education" | "skills",
    field?: string
  ) => {
    if (section && typeof index === "number") {
      const updatedSection = [...formData[section]] as any;

      if (section === "skills") {
        updatedSection[index] = e.target.value;
      } else {
        updatedSection[index] = {
          ...updatedSection[index],
          [field || e.target.name]: e.target.value,
        };
      }

      setFormData({ ...formData, [section]: updatedSection });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const addEntry = (section: "experience" | "education" | "skills") => {
    if (section === "skills") {
      setFormData({ ...formData, skills: [...formData.skills, ""] });
    } else if (section === "experience") {
      setFormData({
        ...formData,
        experience: [...formData.experience, { company: "", role: "" }],
      });
    } else if (section === "education") {
      setFormData({
        ...formData,
        education: [...formData.education, { school: "", degree: "" }],
      });
    }
  };

  const removeEntry = (section: "experience" | "education" | "skills", index: number) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const updatedSection = [...formData[section]] as any;
    updatedSection.splice(index, 1);
    setFormData({ ...formData, [section]: updatedSection });
  };

  const nextSection = () => setCurrentSection(Math.min(currentSection + 1, sections.length - 1));
  const prevSection = () => setCurrentSection(Math.max(currentSection - 1, 0));

  const inputStyle =
    "w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400";

  return (
    <div className="max-w-7xl mx-auto p-6 mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div>
        <h1 className="text-2xl font-bold mb-6">Fill Your Resume</h1>

        {currentSection === 0 && (
          <div className="flex flex-col gap-4">
            <input name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} className={inputStyle} />
            <input name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} className={inputStyle} />
            <input name="wantedJobTitle" placeholder="Job Title" value={formData.wantedJobTitle} onChange={handleChange} className={inputStyle} />
            <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} className={inputStyle} />
            <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} className={inputStyle} />
            <input name="country" placeholder="Country" value={formData.country} onChange={handleChange} className={inputStyle} />
            <input name="city" placeholder="City" value={formData.city} onChange={handleChange} className={inputStyle} />
            <input name="address" placeholder="Address" value={formData.address} onChange={handleChange} className={inputStyle} />
            <input name="postCode" placeholder="Post Code" value={formData.postCode} onChange={handleChange} className={inputStyle} />
          </div>
        )}

        {/* EXPERIENCE */}
        {currentSection === 1 && (
          <div className="flex flex-col gap-4">
            {formData.experience.map((exp, i) => (
              <div key={i} className="flex gap-2">
                <input
                  placeholder="Company"
                  value={exp.company}
                  onChange={(e) => handleChange(e, i, "experience", "company")}
                  className={inputStyle}
                />
                <input
                  placeholder="Role"
                  value={exp.role}
                  onChange={(e) => handleChange(e, i, "experience", "role")}
                  className={inputStyle}
                />
                <button onClick={() => removeEntry("experience", i)} className="bg-red-500 text-white px-2 rounded">
                  <Trash/>
                </button>
              </div>
            ))}
            <button onClick={() => addEntry("experience")} className="bg-blue-500 text-white px-4 py-2 rounded">
              Add Experience
            </button>
          </div>
        )}

        {/* EDUCATION */}
        {currentSection === 2 && (
          <div className="flex flex-col gap-4">
            {formData.education.map((edu, i) => (
              <div key={i} className="flex gap-2">
                <input
                  placeholder="School"
                  value={edu.school}
                  onChange={(e) => handleChange(e, i, "education", "school")}
                  className={inputStyle}
                />
                <input
                  placeholder="Degree"
                  value={edu.degree}
                  onChange={(e) => handleChange(e, i, "education", "degree")}
                  className={inputStyle}
                />
                <button onClick={() => removeEntry("education", i)} className="bg-red-500 text-white px-2 rounded">
                  <Trash></Trash>
                </button>
              </div>
            ))}
            <button onClick={() => addEntry("education")} className="bg-blue-500 text-white px-4 py-2 rounded">
              Add Education
            </button>
          </div>
        )}

        {/* SKILLS */}
        {currentSection === 3 && (
          <div className="flex flex-col gap-4">
            {formData.skills.map((skill, i) => (
              <div key={i} className="flex gap-2">
                <input
                  placeholder="Skill"
                  value={skill}
                  onChange={(e) => handleChange(e, i, "skills")}
                  className={inputStyle}
                />
                <button onClick={() => removeEntry("skills", i)} className="bg-red-500 text-white px-2 rounded">
                    <Trash></Trash>
                </button>
              </div>
            ))}
            <button onClick={() => addEntry("skills")} className="bg-blue-500 text-white px-4 py-2 rounded">
              Add Skill
            </button>
          </div>
        )}

        {/* SUMMARY */}
        {currentSection === 4 && (
          <textarea
            placeholder="Professional Summary"
            name="summary"
            value={formData.summary}
            onChange={handleChange}
            className={`${inputStyle} h-32`}
          />
        )}

        {/* FINAL STEP */}
        <div className="mt-6 flex justify-between">
          {currentSection > 0 && (
            <button onClick={prevSection} className="bg-gray-300 px-4 py-2 rounded">
              Previous
            </button>
          )}

          {currentSection < sections.length - 1 ? (
            <button onClick={nextSection} className="bg-blue-500 text-white px-4 py-2 rounded ml-auto">
              Next
            </button>
          ) : (
            <button
              onClick={handlePrint}
              className="bg-purple-500 text-white px-4 py-2 rounded ml-auto"
            >
              Download Resume
            </button>
          )}
        </div>
      </div>

      {/* ================= PREVIEW ================= */}
      <div
        ref={resumeRef}
        className="bg-white text-gray-800 p-10 rounded-xl shadow-2xl w-full max-w-3xl mx-auto font-sans"
      >
        {/* ===== HEADER ===== */}
        {(
          formData.firstName ||
          formData.lastName ||
          formData.wantedJobTitle ||
          formData.email ||
          formData.phone ||
          formData.address ||
          formData.city ||
          formData.country ||
          formData.postCode
        ) && (

            <div className="border-b-2 border-gray-300 pb-4 mb-6">

              {/* Name */}
              {(formData.firstName || formData.lastName) && (
                <h1 className="text-4xl font-bold tracking-wide">
                  {formData.firstName} {formData.lastName}
                </h1>
              )}

              {/* Job Title */}
              {formData.wantedJobTitle && (
                <p className="text-lg text-blue-600 font-medium mt-1">
                  {formData.wantedJobTitle}
                </p>
              )}

              {/* Contact Info */}
              {(formData.email || formData.phone) && (
                <p className="text-sm text-gray-600 mt-3">
                  {formData.email}
                  {formData.email && formData.phone && " | "}
                  {formData.phone}
                </p>
              )}

              {/* Address */}
              {(formData.address ||
                formData.city ||
                formData.country ||
                formData.postCode) && (
                  <p className="text-sm text-gray-600">
                    {formData.address}
                    {formData.address && " | "}
                    {formData.city}
                    {formData.city && " | "}
                    {formData.country}
                    {formData.postCode && ` ${formData.postCode}`}
                  </p>
                )}

            </div>
          )}


        {/* ===== SUMMARY ===== */}
        {formData.summary && (
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-700 border-b pb-1 mb-2">
              Professional Summary
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {formData.summary}
            </p>
          </div>
        )}

        {/* ===== EXPERIENCE ===== */}
        {formData.experience.some(exp => exp.company || exp.role) && (
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-700 border-b pb-1 mb-3">
              Experience
            </h2>

            {formData.experience.map((exp, i) =>
              exp.company || exp.role ? (
                <div key={i} className="mb-3">
                  <p className="font-semibold text-gray-900 text-lg">
                    {exp.role}
                  </p>
                  <p className="text-gray-600">{exp.company}</p>
                </div>
              ) : null
            )}
          </div>
        )}

        {/* ===== EDUCATION ===== */}
        {formData.education.some(edu => edu.school || edu.degree) && (
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-700 border-b pb-1 mb-3">
              Education
            </h2>

            {formData.education.map((edu, i) =>
              edu.school || edu.degree ? (
                <div key={i} className="mb-3">
                  <p className="font-semibold text-gray-900 text-lg">
                    {edu.degree}
                  </p>
                  <p className="text-gray-600">{edu.school}</p>
                </div>
              ) : null
            )}
          </div>
        )}

        {/* ===== SKILLS ===== */}
        {formData.skills.some(skill => skill) && (
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-700 border-b pb-1 mb-3">
              Skills
            </h2>

            <div className="flex flex-wrap gap-2">
              {formData.skills.map((skill, i) =>
                skill ? (
                  <span
                    key={i}
                    className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ) : null
              )}
            </div>
          </div>
        )}
      </div>

    </div>
  );
}

export default ResumeBuilder;
