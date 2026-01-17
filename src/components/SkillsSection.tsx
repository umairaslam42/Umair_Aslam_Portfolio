import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      title: "Data & ML",
      color: "primary",
      skills: ["Python", "SQL", "Data Preprocessing", "Machine Learning", "Google Colab", "Git"],
    },
    {
      title: "Programming & Development",
      color: "accent",
      skills: ["Python", "MySQL", "OOP", "RESTful API", "Data Pipeline", "API Integration"],
    },
    {
      title: "Database & Backend",
      color: "primary",
      skills: ["Query Optimization", "Database Design", "API Development", "Data Validation", "Secure Backend"],
    },
    {
      title: "Analytical Skills",
      color: "accent",
      skills: ["Research", "Problem Solving", "Algorithmic Thinking", "Documentation", "Tech Adaptation"],
    },
  ];

  return (
    <section id="skills" className="py-24 relative" ref={ref}>
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.15 }}
              className="glass rounded-2xl p-6 hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/5"
            >
              <h3 className={`text-xl font-display font-bold mb-6 ${category.color === 'primary' ? 'text-primary' : 'text-accent'}`}>
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: categoryIndex * 0.15 + skillIndex * 0.05 }}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-default
                      ${category.color === 'primary' 
                        ? 'bg-primary/10 text-primary hover:bg-primary/20' 
                        : 'bg-accent/10 text-accent hover:bg-accent/20'
                      }`}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Languages */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <h3 className="text-2xl font-display font-bold mb-6">Languages</h3>
          <div className="flex flex-wrap justify-center gap-6">
            {[
              { name: "Urdu", level: "Native" },
              { name: "Punjabi", level: "Native" },
              { name: "English", level: "B2 - Independent" },
            ].map((lang) => (
              <div
                key={lang.name}
                className="glass px-6 py-4 rounded-xl text-center min-w-32"
              >
                <p className="font-display font-semibold text-foreground">{lang.name}</p>
                <p className="text-sm text-muted-foreground">{lang.level}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
