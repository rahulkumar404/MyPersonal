"use client";
import { motion } from "framer-motion";
import { useState } from "react";

export default function ProfileSection() {
  const person = {
    name: "Ravinder Kumar",
    role: "Full Stack Developer",
    experience: "3 Years of Experience",
    description:
      "Passionate software engineer with expertise in building scalable web applications using Next.js, ASP.NET Core, and SQL Server. Skilled in frontend and backend development, delivering responsive, user-friendly, and secure solutions for enterprise projects.",
    skills: [
      "Next.js",
      "React",
      "ASP.NET Core",
      "SQL Server",
      "Tailwind CSS",
      "C#",
    ],
  };


  const experiences = [
    {
       role: "Dot Net Developer",
      company: "Silver Touch Technologies Limited.",
      duration: "April 2024 - Present",
      details: [
        "Developed scalable web applications using ASP.NET Core and C#.",
        "Implemented RESTful APIs and integrated with SQL Server databases.",
        "Worked on frontend using React and Tailwind CSS.",
        "Collaborated with UX/UI team to build responsive web designs.",
      ],
    },
    {
      role: "Associate Software Engineer",
      company: "OTS Solutions PVT LTD",
      duration: "Feb 2014 - Oct 2024",
      details: [
        "Design, develop, and maintain web or application modules using technologies such as .NET, C#, SQL, JavaScript, or other relevant stacks",
        "Created stored procedures and optimized SQL queries for performance.",
        "Implemented authentication, authorization, and security best practices.",
        "Participated in code reviews and agile development sprints.",
      ],
    },
  ];


   

  //const [showLanguages, setShowLanguages] = useState(false);
  const [showLanguages] = useState(false); 

  const languages = ["C#", "ASP.NET Core", "ASP.NET MVC", "SQL", "Next.js"];

  const education = [
    {
      year: "2013",
      title: "10th Standard",
      description: "Completed 10th with strong foundation in Science and Math.",
    },
    {
      year: "2015",
      title: "12th Standard",
      description: "Specialized in PCM (Physics, Chemistry, Math).",
    },
    {
      year: "2018",
      title: "Graduation (B.Tech - CSE)",
      description: "Graduated with a focus on Software Engineering.",
    },
    {
      year: "2020",
      title: "Post Graduation (M.Tech - CSE)",
      description: "Advanced studies in AI, Data Science, and Web Technologies.",
    },
  ];

  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="px-6 md:px-10 py-20 bg-gray-50"
      >
        <motion.h2
          className="text-3xl font-bold text-navy-400 mb-12 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          💼 Experience
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {experiences.map((exp, idx) => (
            <motion.div

              key={idx}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
            >
              <h3 className="text-xl font-bold text-gray-800">{exp.role}</h3>
              <p className="text-gray-500 mb-2">{exp.company}</p>
              <p className="text-sm text-gray-400 mb-4">{exp.duration}</p>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                {exp.details.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        <hr className="my-12 mx-8 border-t-4 border-navy-400 rounded-lg" />
      </motion.section>

      {/* ===== PROGRAMMING LANGUAGES ===== */}
      {showLanguages && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4"
        >
          {languages.map((lang, index) => (
            <motion.div
              key={index}
              className="bg-gray-100 text-gray-800 border rounded-xl px-4 py-3 text-center font-medium shadow-sm hover:shadow-md transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {lang}
            </motion.div>
          ))}
        </motion.div>
      )}

      <section className="p-6 md:p-12 bg-gray-50 min-h-screen">
        <h1 className="text-3xl font-bold mb-12 text-center">👨‍💻 About Me</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Left: Profile */}
          <div>
            <div className="flex justify-center mb-6">
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition duration-500">
                <h2 className="text-2xl font-bold text-blue-600">{person.name}</h2>
                <p className="text-gray-700">{person.role}</p>
                <p className="text-sm text-gray-500 mb-4">{person.experience}</p>
                <p className="text-gray-600 mb-6">{person.description}</p>
                {/* Skills */}
                <h3 className="font-semibold mb-3">Skills:</h3>
                <div className="flex flex-wrap gap-2">
                  {person.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm hover:bg-blue-200 transition"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* Right: Education Timeline */}
          <div>
            <h2 className="text-2xl font-bold text-blue-600 mb-8 text-center">
              🎓 Education
            </h2>
            <div className="relative border-l-4 border-blue-500 pl-6">
              {education.map((edu, idx) => (
                <div key={idx} className="mb-10 relative">
                  {/* Circle marker */}
                  <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-blue-500 border-4 border-white"></div>
                  {/* Content */}
                  <div className="bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition">
                    <h3 className="font-bold text-lg text-gray-800">
                      {edu.title}
                    </h3>
                    <p className="text-sm text-gray-500">{edu.year}</p>
                    <p className="mt-2 text-gray-600">{edu.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
