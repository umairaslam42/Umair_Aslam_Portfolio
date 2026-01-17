import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, ExternalLink } from "lucide-react";

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const experience = {
    company: "TecniForge",
    location: "Sahiwal, Pakistan",
    website: "https://tecniforge.com/",
    role: "Data Engineer | Machine Learning & Analytics",
    period: "Oct 2025 - Present",
    activities: [
      "Built and maintained data pipelines for transactional systems (bookings, sales, inventory)",
      "Cleaned, transformed, and structured data to support analytics and ML workflows",
      "Optimized database queries and ensured data quality, consistency, and reliability",
      "Integrated APIs for automated data ingestion and reporting",
      "Debugged data issues and improved overall system performance",
    ],
    tools: ["Python", "SQL", "APIs / Data Integration", "Data Modeling & Query Optimization", "Git"],
  };

  return (
    <section id="experience" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent" />

            {/* Experience card */}
            <div className="relative pl-20">
              {/* Timeline dot */}
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.4 }}
                className="absolute left-5 top-8 w-6 h-6 rounded-full bg-primary glow-primary"
              />

              <div className="glass rounded-2xl p-8 hover:border-primary/30 transition-colors">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                        <Briefcase className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-display font-bold">{experience.company}</h3>
                        <p className="text-muted-foreground text-sm">{experience.location}</p>
                      </div>
                    </div>
                    <a
                      href={experience.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary hover:underline text-sm"
                    >
                      Visit Website <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                    {experience.period}
                  </span>
                </div>

                <h4 className="text-lg font-display font-semibold text-accent mb-4">
                  {experience.role}
                </h4>

                <div className="mb-6">
                  <h5 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
                    Main Activities
                  </h5>
                  <ul className="space-y-3">
                    {experience.activities.map((activity, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                        className="flex items-start gap-3 text-muted-foreground"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                        {activity}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
                    Tools & Technologies
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {experience.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
