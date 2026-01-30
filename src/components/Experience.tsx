import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar, CheckCircle } from "lucide-react";

const responsibilities = [
  "Building full-stack features with React, Node.js, and databases",
  "Collaborating with team members using Agile methodologies",
  "Integrating third-party APIs and services",
  "Debugging and optimizing application performance",
  "Writing clean, maintainable, and documented code",
  "Participating in code reviews and technical discussions"
];

export const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-padding relative bg-card/30">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">
            Work Experience
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Professional <span className="text-gradient">Journey</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          {/* Timeline line */}
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-border" />

            {/* Experience Card */}
            <div className="relative flex gap-6">
              {/* Timeline dot */}
              <div className="relative z-10 flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center animate-pulse-glow">
                  <Briefcase className="h-7 w-7 text-primary" />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 glass rounded-2xl p-8 hover-lift">
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <h3 className="font-display text-2xl font-bold text-foreground">
                    Full Stack Web Developer
                  </h3>
                  <span className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20">
                    Current
                  </span>
                </div>

                <div className="flex items-center gap-2 text-muted-foreground mb-6">
                  <Calendar className="h-4 w-4" />
                  <span>6 Months Experience</span>
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Working on real-world projects, developing full-stack applications, 
                  and continuously improving my skills in modern web technologies. 
                  Focused on delivering high-quality, user-centered solutions.
                </p>

                <div className="space-y-4">
                  <h4 className="font-display font-semibold text-foreground">
                    Key Responsibilities
                  </h4>
                  <ul className="grid md:grid-cols-2 gap-3">
                    {responsibilities.map((item, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                        className="flex items-start gap-2"
                      >
                        <CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
