import React from "react";
import { motion } from "framer-motion";
import { Code, Briefcase, GraduationCap, Award } from "lucide-react";

const About = () => {
  const skills = [
    "React.js",
    "Next.js",
    "JavaScript",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "Redux",
    "Node.js",
    "Git",
  ];

  return (
    <section id="about" className="py-20 bg-gray-800/50">
      <div className="container mx-auto px-6">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold mb-6">Who am I?</h3>
            <p className="text-gray-300 mb-6">
              I'm a frontend developer specializing in JavaScript and React.JS,
              with hands-on experience in building user-friendly web
              applications. My internships have equipped me with skills in UI
              development, responsiveness, and API integration.
            </p>
            <p className="text-gray-300 mb-6">
              I take pride in launching successful projects like FitForge, which
              reached the Top 4 on Product Hunt. I am passionate about web
              technologies and continuous learning.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <Briefcase className="text-blue-500" size={20} />
                  <h4 className="font-medium">Experience</h4>
                </div>
                <p className="text-gray-400">2+ Years</p>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <GraduationCap className="text-blue-500" size={20} />
                  <h4 className="font-medium">Education</h4>
                </div>
                <p className="text-gray-400">B.Sc. Computer Science</p>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <Code className="text-blue-500" size={20} />
                  <h4 className="font-medium">Projects</h4>
                </div>
                <p className="text-gray-400">5+ Completed</p>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <Award className="text-blue-500" size={20} />
                  <h4 className="font-medium">Achievement</h4>
                </div>
                <p className="text-gray-400">Top 4 on Product Hunt</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bg-gray-800/80 rounded-2xl p-8 backdrop-blur-sm"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold mb-6">My Skills</h3>

            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill}
                  className="bg-gray-700/80 text-blue-400 px-4 py-2 rounded-full"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                  whileHover={{
                    y: -5,
                    backgroundColor: "rgba(59, 130, 246, 0.2)",
                    transition: { duration: 0.2 },
                  }}
                >
                  {skill}
                </motion.div>
              ))}
            </div>

            <div className="mt-10">
              <h3 className="text-xl font-bold mb-6">Education</h3>
              <div className="relative pl-8 pb-10 border-l-2 border-blue-500/30">
                <div className="absolute left-0 top-1 w-4 h-4 bg-blue-500 rounded-full -translate-x-1/2"></div>
                <h4 className="text-lg font-medium text-blue-400">
                  Bachelor's in Computer Science
                </h4>
                <p className="text-gray-400">
                  Orissa University of Agriculture and Technology
                </p>
                <p className="text-gray-500">08/2021 - 05/2024</p>
              </div>
            </div>

            <div className="">
              <h3 className="text-xl font-bold mb-6">Work Experience</h3>
              <div className="space-y-8">
                <div className="relative pl-8 pb-8 border-l-2 border-blue-500/30">
                  <div className="absolute left-0 top-1 w-4 h-4 bg-blue-500 rounded-full -translate-x-1/2"></div>
                  <h4 className="text-lg font-medium text-blue-400">
                    Frontend Development Contractor
                  </h4>
                  <p className="text-gray-400">Finhaat</p>
                  <p className="text-gray-500">08/2024 - 11/2024</p>
                </div>

                <div className="relative pl-8 pb-8 border-l-2 border-blue-500/30">
                  <div className="absolute left-0 top-1 w-4 h-4 bg-blue-500 rounded-full -translate-x-1/2"></div>
                  <h4 className="text-lg font-medium text-blue-400">
                    Web Developer Intern
                  </h4>
                  <p className="text-gray-400">WeAnalyz</p>
                  <p className="text-gray-500">07/2023 - 07/2024</p>
                </div>

                <div className="relative pl-8 border-l-2 border-blue-500/30">
                  <div className="absolute left-0 top-1 w-4 h-4 bg-blue-500 rounded-full -translate-x-1/2"></div>
                  <h4 className="text-lg font-medium text-blue-400">
                    Web Developer Intern
                  </h4>
                  <p className="text-gray-400">webautomation.in</p>
                  <p className="text-gray-500">12/2022 - 01/2023</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
