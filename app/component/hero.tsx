"use client";
//import Image from "next/image";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { FiPhone, FiMapPin, FiMail, FiClock } from "react-icons/fi";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

// ✅ Wrap Next.js Image to make it motion-capable
const MotionImage = motion(Image);

export default function Hero() {
  const [showLanguages] = useState(false);

  // Example education data
   const person = {
    name: "RahulKumar",
    role: "Full Stack Developer",
    experience: "3 Years of Experience",
    description:
      "Passionate software engineer with expertise in building scalable web applications using Next.js, ASP.NET Core, and SQL Server. Skilled in frontend and backend development, delivering responsive, user-friendly, and secure solutions for enterprise projects.",
    skills: [
      "ASP.NET MVC",
      "Next.js",
      "React",
      "ASP.NET Core",
      "JavaScript",
      "JQuery",
      "SQL Server",
      "PostgreSQL",
      "Tailwind CSS",
      "C#",
    ],
    image: "/profile.jpeg", // 👉 Place your image in public/profile.jpeg
  };
   const education = [
      {
      year: "2014",
      title: "10th Standard",
      description: "Completed 10th with strong foundation in Science and Math.",
    },
    {
      year: "2016",
      title: "12th Standard",
      description: "Specialized in Commerce.",
    },
    {
      year: "2019",
      title: "Graduation (BCA - Computer Applications)",
      description: "Graduated with a focus on Software Engineering.",
    },
    {
      year: "2022",
      title: "Post Graduation (MCA - Computer Applications)",
      description: "Advanced studies in AI, Data Science, and Web Technologies.",
    },
  ];
 const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Message sent by ${form.name}!`);
    setForm({ name: "", email: "", message: "" });
  };

  // Scroll to contact section (used by the freelance CTA button)
  const scrollToContact = () => {
    const el = document.getElementById("contact-section");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  
const contactInfo = [
    { icon: <FiPhone className="text-blue-600 w-6 h-6" />, title: "Phone", value: "+91 7620657488" },
    { icon: <FiMapPin className="text-blue-600 w-6 h-6" />, title: "Location", value: "Ahmedabad, India" },
    { icon: <FiMail className="text-blue-600 w-6 h-6" />, title: "Email", value: "rahulkumarn800@gmail.com" },
    { icon: <FiClock className="text-blue-600 w-6 h-6" />, title: "Working Hours", value: "Mon - Fri, 9:30 AM - 6:30 PM" },
  ];
  const languages = ["C#", "ASP.NET Core", "ASP.NET MVC", "SQL", "Next.js"];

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

  // Framer Motion variants for the projects grid
  const projectsContainer = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
  };

  const projectItem = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0 },
  };


  return (
    <>
      {/* ===== HERO SECTION ===== */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="bg-[#0f172a] text-white flex flex-col md:flex-row justify-between items-center px-10 py-20 md:py-32 rounded-3xl mx-0 md:mx-6 mt-6 shadow-lg w-full"
        >
        {/* Left Content */}
        <motion.div
          className="flex-1"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <h3 className="text-gray-400 text-lg">Hello, It&apos;s Me</h3>
          <h1 className="text-4xl md:text-6xl font-bold mt-2">
            Rahul<span className="text-white">Kumar</span>
          </h1>

          <motion.h2
            className="text-xl md:text-2xl mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.6 }}
          >
            And I&apos;m a{" "}
            <span className="text-cyan-400 font-semibold">
              Full Stack Developer
            </span>
          </motion.h2>

          <motion.p
            className="text-gray-400 mt-4 max-w-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.3, delay: 0.8 }}
          >
            Passionate software engineer with expertise in building scalable web
            applications using ASP.NET MVC, Next.js, ASP.NET Core, and SQL Server.
          </motion.p>

          {/* Buttons */}
          <div className="flex gap-4 mt-8">
            {/* Download CV */}
            <motion.a
              href="/RahulUpdated.pdf" // put in /public or replace with API path
              download="/RahulUpdated.pdf"
              className="px-6 py-3 bg-cyan-400 text-black font-semibold rounded-full shadow-md hover:bg-cyan-300 transition"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5, delay: 1 }}
            >
              Download CV
            </motion.a>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          className="flex-1 mt-10 md:mt-0 w-full h-full"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <motion.div 
            className="relative w-full h-full rounded-3xl overflow-hidden shadow-xl"
            style={{
              minHeight: '500px',
              maxHeight: '90vh'
            }}
          >
            <MotionImage
              src={person.image}
              alt="profile"
              fill
              quality={100}
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="absolute inset-0"
              style={{
                objectFit: 'cover',
                objectPosition: 'center top',
                width: '100%',
                height: '100%',
                position: 'absolute'
              }}
              initial={{ scale: 1.02, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
            />
          </motion.div>
        </motion.div>
      </motion.section>

      {/* ===== EXPERIENCE SECTION ===== */}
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
        <motion.h2
          className="text-2xl font-bold mb-6 text-gray-800 text-center"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        ><br></br>
          🚀 Projects I&apos;ve Done
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={projectsContainer}
          initial="hidden"
          animate="show"
        >
          {projects.map((p, idx) => (
            <motion.div
              key={idx}
              variants={projectItem}
              whileHover={{ scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="bg-white rounded-2xl shadow-lg p-6"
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
        </motion.div>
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
       
      {/* ===== ABOUT/EDUCATION SECTION ===== */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="p-6 md:p-12 bg-gray-50 min-h-screen"
      >
        <motion.h1
          className="text-3xl font-bold mb-12 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          👨‍💻 About Me
        </motion.h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Left: Profile */}
          <motion.div
            className="flex justify-center mb-6"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <motion.div
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition duration-500"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-navy-400">{person.name}</h2>
              <p className="text-gray-700">{person.role}</p>
              <p className="text-sm text-gray-500 mb-4">{person.experience}</p>
              <p className="text-gray-600 mb-6">{person.description}</p>
              {/* Skills */}
              <h3 className="font-semibold mb-3">Skills:</h3>
              <div className="flex flex-wrap gap-2">
                {person.skills.map((skill, idx) => (
                  <motion.span
                    key={idx}
                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm hover:bg-blue-200 transition"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>
          {/* Right: Education Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <h2 className="text-2xl font-bold text-navy-400 mb-8 text-center">
              🎓 Education
            </h2>
            <div className="relative border-l-4 border-navy-500 pl-6">
              {education.map((edu, idx) => (
                <motion.div
                  key={idx}
                  className="mb-10 relative"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.2 }}
                >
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
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* ===== FREELANCE CTA ===== */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="px-6 md:px-10 py-8 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl text-white max-w-6xl mx-auto my-8"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl md:text-2xl font-bold">I'm available for freelance work</h3>
            <p className="text-sm md:text-base text-cyan-100/90 mt-2">Looking for contracts or part-time opportunities — let's build something great together.</p>
          </div>
          <div>
            <motion.button
              onClick={scrollToContact}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-3 bg-white text-blue-700 font-semibold rounded-full shadow-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-white"
            >
              Contact me
            </motion.button>
          </div>
        </div>
      </motion.section>

      {/* ===== CONTACT SECTION ===== */}
      <section id="contact-section" className="flex justify-center items-center min-h-screen bg-gray-50 px-6 py-12">
        <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left Column: Contact Info */}
          
          <div className="w-full bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Get in Touch</h2>
            <p className="text-gray-500 mb-6">
              Fill out the form or reach us via the contact details below. We’ll get back to you as soon as possible.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
              {contactInfo.map((info, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 bg-white p-4 rounded-xl shadow hover:shadow-lg transition"
                >
                  <div>{info.icon}</div>
                  <div>
                    <h3 className="font-semibold text-gray-700">{info.title}</h3>
                    <p className="text-gray-500">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Right Column: Contact Form */}
          <div className="w-full bg-white p-8 rounded-2xl shadow-lg">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Rahul Kumar"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="rahulkumarn800@email.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  required
                  placeholder="Write your message here..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
                />
              </div>
              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold shadow-md hover:bg-blue-500 transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
