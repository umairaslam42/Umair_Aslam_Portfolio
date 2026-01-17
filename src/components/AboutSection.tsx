import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Briefcase, Code, Database } from "lucide-react";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { icon: GraduationCap, label: "CGPA", value: "3.63/4.0" },
    { icon: Briefcase, label: "Experience", value: "Data Engineer" },
    { icon: Code, label: "Languages", value: "Python, SQL" },
    { icon: Database, label: "Focus", value: "ML & Analytics" },
  ];

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
              <p className="text-lg text-muted-foreground leading-relaxed relative z-10">
                A motivated <span className="text-primary font-medium">Computer Science graduate</span> with 
                strong experience in software development, AI, and data-driven problem solving. 
                Skilled in building scalable web and mobile applications, analyzing datasets, and 
                applying machine learning techniques to extract meaningful insights.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mt-4 relative z-10">
                With hands-on expertise in <span className="text-accent font-medium">Android development</span>, 
                backend engineering, and data analytics tools. Passionate about continuous learning, 
                research, and creating high-impact solutions.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                className="gradient-border p-6 text-center hover:scale-105 transition-transform cursor-default"
              >
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <p className="text-2xl font-display font-bold text-foreground mb-1">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16"
        >
          <h3 className="text-2xl font-display font-bold mb-8 text-center">
            Education
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass rounded-2xl p-6 hover:border-primary/30 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-display font-semibold mb-1">
                    BS Computer Science
                  </h4>
                  <p className="text-primary text-sm mb-2">
                    COMSATS University Islamabad (Sahiwal)
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Sep 2021 - Jul 2025 | CGPA: 3.63/4.0
                  </p>
                </div>
              </div>
            </div>
            <div className="glass rounded-2xl p-6 hover:border-primary/30 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h4 className="text-lg font-display font-semibold mb-1">
                    Higher Secondary School
                  </h4>
                  <p className="text-accent text-sm mb-2">
                    Punjab College Sahiwal
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Jun 2019 - Oct 2021
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
