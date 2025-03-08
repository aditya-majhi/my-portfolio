import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Palette,
  Code,
  ChevronDown,
  ChevronUp,
  X,
  Smartphone,
  LayoutGrid,
  LineChart,
  Check,
} from "lucide-react";

const ServiceCard = ({ icon, title, description, price, features }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      className="bg-gray-800/80 backdrop-blur-sm rounded-xl overflow-hidden"
      whileHover={{ y: -10, transition: { duration: 0.3 } }}
      layoutId={`service-card-${title}`}
    >
      <div className="p-8">
        <div className="w-16 h-16 bg-blue-500/20 text-blue-500 rounded-lg flex items-center justify-center mb-6">
          {icon}
        </div>

        <h3 className="text-xl font-bold mb-3">{title}</h3>
        <p className="text-gray-400 mb-6">{description}</p>

        <div className="flex justify-between items-center">
          <motion.button
            className="text-blue-500 flex items-center gap-1"
            onClick={() => setExpanded(!expanded)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {expanded ? (
              <>
                <span>Less info</span>
                <ChevronUp size={18} />
              </>
            ) : (
              <>
                <span>More info</span>
                <ChevronDown size={18} />
              </>
            )}
          </motion.button>
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <ul className="mt-6 space-y-3">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Check
                      size={18}
                      className="text-blue-500 mt-1 flex-shrink-0"
                    />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Palette size={32} />,
      title: "Web Design",
      description:
        "Modern, responsive web designs that focus on user experience and aesthetics.",
      features: [
        "Custom UI/UX Design",
        "Responsive Design for All Devices",
        "Interactive Prototypes",
        "Design System Creation",
        "Brand Integration",
        "2 Rounds of Revisions",
      ],
    },
    {
      icon: <Code size={32} />,
      title: "Web Development",
      description:
        "Full-featured web applications built with modern frameworks and best practices.",
      features: [
        "React.js/Next.js Development",
        "Full Responsive Implementation",
        "API Integration",
        "State Management (Redux)",
        "Performance Optimization",
        "Basic SEO Setup",
      ],
    },
    {
      icon: <LayoutGrid size={32} />,
      title: "UI Component Library",
      description:
        "Custom UI component libraries built with React, Tailwind and modern design systems.",
      features: [
        "Reusable Component Architecture",
        "Storybook Documentation",
        "Accessibility Compliance",
        "Theme Customization",
        "Animation Integration",
        "Detailed Implementation Guide",
      ],
    },
    {
      icon: <Smartphone size={32} />,
      title: "Responsive Optimization",
      description:
        "Optimize existing websites for perfect display across all devices and screen sizes.",
      features: [
        "Mobile-First Approach",
        "Cross-Browser Compatibility",
        "Performance Optimization",
        "Touch-Friendly Interface",
        "Screen Size Adaptability",
        "Testing on Multiple Devices",
      ],
    },
  ];

  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My Services</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Professional web design and development services tailored to your
            needs. From concept to deployment, I ensure quality and satisfaction
            at every step.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ServiceCard {...service} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
