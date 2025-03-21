import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Github,
  X,
  ChevronLeft,
  ChevronRight,
  Laptop,
  Smartphone,
} from "lucide-react";
import cardAPI from "../API/CardAPI"; // Update with the correct path

const ProjectCard = ({
  title,
  about,
  lap_images,
  phn_images,
  logos,
  githubLink,
  link,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [viewMode, setViewMode] = useState("laptop"); // 'laptop' or 'mobile'

  const images = viewMode === "laptop" ? lap_images : phn_images;

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const toggleViewMode = (e) => {
    e.stopPropagation();
    setViewMode((prev) => (prev === "laptop" ? "mobile" : "laptop"));
    setCurrentImageIndex(0); // Reset to first image when switching view modes
  };

  return (
    <>
      <motion.div
        className="bg-gray-800/80 rounded-xl overflow-hidden cursor-pointer group"
        whileHover={{ y: -10 }}
        onClick={() => setIsOpen(true)}
      >
        <div className="relative aspect-video overflow-hidden">
          <img
            src={lap_images[0]} // Using the first laptop image as thumbnail
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        <div className="p-6">
          <div className="flex flex-wrap gap-2 mb-4">
            {logos.map((logo, index) => (
              <span
                key={index}
                className="text-xs font-medium px-2 py-1 rounded-full bg-blue-500/20"
              >
                {logo}
              </span>
            ))}
          </div>

          <h3 className="text-xl font-bold mb-2">{title}</h3>
          <p className="text-gray-400 line-clamp-2">{about}</p>
        </div>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-gray-800 rounded-xl overflow-hidden max-w-4xl relative w-[90%] h-[98vh]"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <button
                className="absolute top-4 right-4 z-10 bg-gray-900/80 text-white p-2 rounded-full"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsOpen(false);
                }}
              >
                <X size={20} />
              </button>

              {/* Image Carousel */}
              <div className="relative aspect-video h-[57%] m-auto">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${viewMode}-${currentImageIndex}`}
                    src={images[currentImageIndex]}
                    alt={`${title} screenshot ${currentImageIndex + 1}`}
                    className="w-full h-full object-contain bg-gray-900"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  />
                </AnimatePresence>

                {/* View mode toggle */}
                <button
                  className="absolute top-4 left-4 z-10 bg-gray-900/80 text-white p-2 rounded-full"
                  onClick={toggleViewMode}
                >
                  {viewMode === "laptop" ? (
                    <Smartphone size={20} />
                  ) : (
                    <Laptop size={20} />
                  )}
                </button>

                {/* Image navigation */}
                {images.length > 1 && (
                  <>
                    <button
                      className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-gray-900/80 text-white p-2 rounded-full z-10"
                      onClick={prevImage}
                    >
                      <ChevronLeft size={24} />
                    </button>
                    <button
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gray-900/80 text-white p-2 rounded-full z-10"
                      onClick={nextImage}
                    >
                      <ChevronRight size={24} />
                    </button>

                    {/* Image indicators */}
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                      {images.map((_, index) => (
                        <button
                          key={index}
                          className={`w-2 h-2 rounded-full ${
                            index === currentImageIndex
                              ? "bg-white"
                              : "bg-gray-500"
                          }`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setCurrentImageIndex(index);
                          }}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {logos.map((logo, index) => (
                    <span
                      key={index}
                      className="text-xs font-medium px-2 py-1 rounded-full bg-blue-500/20"
                    >
                      {logo}
                    </span>
                  ))}
                </div>

                <h3 className="text-2xl font-bold mb-4">{title}</h3>
                <p className="text-gray-300 mb-6">{about}</p>

                <div className="flex gap-4">
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>

                  <a
                    href={githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Github size={18} />
                    View Code
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState("all");

  const filters = [
    { value: "all", label: "All Projects" },
    { value: "react", label: "React" },
    { value: "tailwind", label: "Tailwind CSS" },
    { value: "javascript", label: "JavaScript" },
    { value: "html", label: "HTML/CSS" },
  ];

  // Function to check if a project has a specific technology
  const hasTechnology = (logoArray, tech) => {
    // This is a simple way to check if a technology is used in a project
    // You might need to adapt this based on how your logos are structured
    return JSON.stringify(logoArray).toLowerCase().includes(tech.toLowerCase());
  };

  const filteredProjects =
    filter === "all"
      ? cardAPI
      : cardAPI.filter((project) => hasTechnology(project.logos, filter));

  return (
    <section id="projects" className="py-20 bg-gray-800/50">
      <div className="container mx-auto px-6">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My Projects</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills and
            experience in building modern web applications.
          </p>
        </motion.div>

        <motion.div
          className="flex justify-center flex-wrap gap-3 mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {filters.map((item) => (
            <motion.button
              key={item.value}
              className={`px-4 py-2 rounded-full font-medium transition-colors ${
                filter === item.value
                  ? "bg-blue-600 text-white"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
              onClick={() => setFilter(item.value)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {item.label}
            </motion.button>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.key}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
