import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";

export const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-padding relative">
      <div className="absolute inset-0 bg-radial-gradient opacity-30" />

      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">
            Portfolio
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A selection of projects that showcase my skills and experience in building
            real-world applications
          </p>
        </motion.div>

        <div className="grid gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-2xl overflow-hidden hover-lift group"
            >
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Project Image/Visual */}
                <div className="relative h-64 lg:h-auto bg-gradient-to-br from-primary/20 via-secondary to-purple-500/20 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-grid opacity-30" />
                  <div className="relative z-10 p-8">
                    <div className="w-full max-w-xs mx-auto">
                      <div className="aspect-video bg-background/80 rounded-lg border border-border/50 shadow-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                        <span className="font-display text-2xl font-bold text-gradient">
                          {project.title.split(" ")[0]}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-8 lg:p-10 flex flex-col justify-center">
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Problem Solved */}
                  <div className="mb-6 p-4 rounded-lg bg-primary/5 border border-primary/10">
                    <p className="text-sm text-primary font-medium mb-1">Problem Solved</p>
                    <p className="text-sm text-muted-foreground">{project.problemSolved}</p>
                  </div>

                  {/* Key Features */}
                  <div className="mb-6">
                    <p className="text-sm font-medium text-foreground mb-3">Key Features</p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {project.features.slice(0, 4).map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <ArrowRight className="h-3 w-3 text-primary flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack */}
                  <div className="mb-8">
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs font-medium bg-secondary/50 text-primary/80 rounded-full border border-primary/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-4">
                    {project.liveUrl && (
                      <Button asChild className="glow-sm">
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                    {project.githubUrl && (
                      <Button variant="outline" asChild className="border-border hover:border-primary/50">
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="mr-2 h-4 w-4" />
                          View Code
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
