import {  useState } from "react";

interface Resume {
  _id: string;
  title: string;
  image: string;
  rating: number;
  createdAt: string;
  updatedAt: string;
}

function Profile() {
  const [resumes, setResumes] = useState<Resume[]>([
    {
      _id: "1",
      title: "Frontend Developer Resume",
      image: "https://via.placeholder.com/400x500",
      rating: 4,
      createdAt: "2025-05-02",
      updatedAt: "2025-05-05",
    },
    {
      _id: "2",
      title: "React Internship Resume",
      image: "https://via.placeholder.com/400x500",
      rating: 5,
      createdAt: "2025-04-20",
      updatedAt: "2025-04-25",
    },
    {
      _id: "3",
      title: "Fullstack Developer Resume",
      image: "https://via.placeholder.com/400x500",
      rating: 3,
      createdAt: "2025-03-15",
      updatedAt: "2025-03-20",
    },
  ]);

 console.log(setResumes);
 
  return (
    <div className="max-w-6xl mx-auto my-10 p-6">
      <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
        My Resumes
      </h2>
      {resumes.length === 0 && (
        <p className="text-gray-500 text-center dark:text-gray-400">
          No resumes created yet.
        </p>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {resumes.map((resume) => (
          <div
            key={resume._id}
            className="bg-white dark:border dark:border-amber-50  dark:bg-transparent rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
          >
            <div className="h-60 overflow-hidden">
              <img
                src={resume.image}
                alt={resume.title}
                className="w-full h-full object-cover hover:scale-105 transition duration-300"
              />
            </div>

            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {resume.title}
              </h3>

              <div className="flex items-center mt-2">
                {Array.from({ length: 5 }).map((_, index) => (
                  <span
                    key={index}
                    className={`text-xl ${
                      index < resume.rating
                        ? "text-yellow-400"
                        : "text-gray-300 dark:text-gray-600"
                    }`}
                  >
                    ★
                  </span>
                ))}
                <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">
                  ({resume.rating}/5)
                </span>
              </div>

              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                Created: {new Date(resume.createdAt).toDateString()}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Updated: {new Date(resume.updatedAt).toDateString()}
              </p>

              <div className="flex justify-between mt-4 gap-2">
                <button className="flex-1 px-3 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 transition">
                  Edit
                </button>

                <button className="flex-1 px-3 py-2 bg-green-500 text-white rounded-lg text-sm hover:bg-green-600 transition">
                  Download
                </button>

                <button className="flex-1 px-3 py-2 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600 transition">
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Profile;
