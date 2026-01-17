import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Smartphone, Brain, BarChart3, Calendar } from "lucide-react";

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      icon: Smartphone,
      title: "DealKar",
      subtitle: "AI-Enabled Mobile Phone Condition Evaluation App",
      period: "Apr 2024 - Jun 2025",
      description: [
        "Developed a mobile application allowing users to upload phone images for condition evaluation",
        "Integrated an AI model to identify mobile phones, classify front/back images, and detect scratches",
        "Built modules for chat, product management, expert review, and admin approval workflows",
        "Used Firebase for real-time database, authentication, and storage",
      ],
      tags: ["Android", "AI/ML", "Firebase", "Computer Vision"],
      gradient: "from-primary to-cyan-400",
    },
    {
      icon: Brain,
      title: "Student Dropout Prediction",
      subtitle: "Machine Learning Risk Analysis",
      period: "Aug 2024 - Dec 2024",
      description: [
        "Developed machine learning models to predict student dropout risk using academic and demographic data",
        "Performed data cleaning, feature engineering, and exploratory data analysis",
        "Generated insights to support data-driven academic retention strategies",
      ],
      tags: ["Python", "Machine Learning", "Data Analysis", "Feature Engineering"],
      gradient: "from-accent to-pink-400",
    },
    {
      icon: BarChart3,
      title: "Hotel & POS Analytics",
      subtitle: "Operational Data Analysis System",
      period: "Nov 2025 - Present",
      description: [
        "Analyzed transactional data from hotel and POS systems to identify operational patterns",
        "Extracted, cleaned, and structured relational data to support reporting",
        "Enabled data-driven improvements in booking, inventory, and sales workflows",
      ],
      tags: ["Data Analysis", "SQL", "Business Intelligence", "Reporting"],
      gradient: "from-green-400 to-primary",
    },
  ];

  return (
    <section id="projects" className="py-24 relative" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group"
            >
              <div className="glass rounded-2xl p-6 h-full flex flex-col hover:border-primary/30 transition-all hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-2">
                {/* Header */}
                <div className="mb-6">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${project.gradient} p-3 mb-4 group-hover:scale-110 transition-transform`}>
                    <project.icon className="w-full h-full text-primary-foreground" />
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <Calendar className="w-4 h-4" />
                    {project.period}
                  </div>
                  <h3 className="text-xl font-display font-bold mb-1">{project.title}</h3>
                  <p className="text-primary text-sm">{project.subtitle}</p>
                </div>

                {/* Description */}
                <ul className="space-y-2 mb-6 flex-grow">
                  {project.description.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
