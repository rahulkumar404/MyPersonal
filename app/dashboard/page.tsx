"use client";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function Dashboard() {
  // Dummy data for charts
  const projectData = [
    { month: "Jan", projects: 2 },
    { month: "Feb", projects: 4 },
    { month: "Mar", projects: 3 },
    { month: "Apr", projects: 6 },
    { month: "May", projects: 5 },
  ];

  const skillsData = [
    { name: "Frontend", value: 45 },
    { name: "Backend", value: 30 },
    { name: "Database", value: 15 },
    { name: "Others", value: 15 },
  ];
  const COLORS = ["#3b82f6", "#22c55e", "#f59e0b", "#6366f1"];

  const experiences = [
    
  {
    company: "Silver Touch Technologies Limited",
    role: ".NET Developer",
    duration: "2024 - Present",
    description:
      "Developing and maintaining modern web applications using ASP.NET MVC, Web API, React, Next.js, and Tailwind CSS. Collaborating with cross-functional teams to deliver scalable and high-performance solutions.",
  },
    {
    company: "OTS Solutions Pvt. Ltd.",
    role: "Software Engineer",
    duration: "2023 - 2024",
    description:
      "Engineered enterprise-level ERP modules with .NET Core, C#, and SQL Server. Improved system performance and implemented new business logic to streamline client operations.",
  },
      {
    company: "Creative Web Agency",
    role: "Intern Trainee",
    duration: "4 Months",
    description:
      "Designed and developed responsive full-stack web applications using ASP.NET MVC and C#. Implemented front-end features with HTML, CSS, JavaScript, and optimized user experience (UX). Gained practical experience in both front-end and back-end development following OOP principles and MVC architecture.",
  },
  ];

  // Projects data
  const projects = [
    {
      title: "Amritkaal Website",
      company: "Silver Touch Technologies Limited",
      summary:
        "Built a public-facing website for Amritkaal using Next.js and Tailwind CSS. Integrated CMS and optimized for SEO.",
      year: "2025",
      url: "https://amritkaal.nic.in/",
      repo: "",
      tech: ["ASP.NET Core", "C#", "SQL Server", "JavaScript", "jQuery"],
    },
    {
      title: "Mumbai Customs Zone 3 Airport Special Cargo",
      company: "Silver Touch Technologies Limited",
      summary:
        "Implemented performance improvements and new business logic for core ERP modules.",
      year: "2024",
      url: "https://mumbaicustomszone3.gov.in/airport-special-cargo-about-us",
      repo: "",
      tech: ["ASP.NET Core", "SQL Server"],
    },
    {
      title: "Portfolio Website",
      company: "Personal",
      summary: "Developed this portfolio site using Next.js, Tailwind CSS and Framer Motion.",
      year: "2025",
      url: "https://personal-orpin-nu.vercel.app/",
      repo: "",
      tech: ["Next.js", "Framer Motion", "Tailwind CSS"],
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 p-6 md:p-10">
      {/* Page Title */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-4xl font-extrabold text-gray-800 mb-8 text-center"
      >
        📊 Skills Dashboard
      </motion.h1>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Line Chart */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <h2 className="text-xl font-semibold mb-4">Projects Over Time</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={projectData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="projects"
                stroke="#3b82f6"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Pie Chart */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <h2 className="text-xl font-semibold mb-4">Skills Breakdown</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={skillsData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {skillsData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Projects I Have Done */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mt-12"
      >
        <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
          🚀 Projects I&apos;ve Done
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((p, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.03 }}
              className="bg-white rounded-2xl shadow-lg p-6 transition"
            >
              <h3 className="text-lg font-bold text-gray-800">{p.title}</h3>
              <p className="text-sm text-gray-500">{p.company} • {p.year}</p>
              <p className="mt-3 text-gray-600">{p.summary}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {p.tech?.map((t, i) => (
                  <span key={i} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full">{t}</span>
                ))}
              </div>

              <div className="mt-4 flex gap-3">
                {p.url && (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Open ${p.title} live site`}
                    aria-label={`Open ${p.title} live site in a new tab`}
                    className="text-sm bg-cyan-500 text-white px-3 py-1 rounded-lg hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300"
                  >
                    Live
                  </a>
                )}
                {p.repo && (
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Open ${p.title} source code`}
                    aria-label={`Open ${p.title} source repository in a new tab`}
                    className="text-sm bg-gray-100 text-gray-800 px-3 py-1 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-300"
                  >
                    Source
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Work Experience */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="mt-12"
      >
        <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
          💼 Company Name
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl shadow-lg p-6 transition"
            >
              <h3 className="text-lg font-bold text-blue-600">{exp.company}</h3>
              <p className="text-gray-700">{exp.role}</p>
              <p className="text-sm text-gray-500">{exp.duration}</p>
              <p className="mt-2 text-gray-600">{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
