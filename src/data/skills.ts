import { 
  Code2, 
  Server, 
  Database, 
  Wrench, 
  GitBranch,
  Layout,
  Smartphone,
  Shield
} from "lucide-react";

export interface Skill {
  name: string;
  icon?: string;
}

export interface SkillCategory {
  title: string;
  icon: typeof Code2;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    icon: Layout,
    skills: [
      { name: "React" },
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "Tailwind CSS" },
      { name: "Responsive Design" },
    ]
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "REST APIs" },
      { name: "Authentication" },
    ]
  },
  {
    title: "Databases",
    icon: Database,
    skills: [
      { name: "MongoDB" },
      { name: "PostgreSQL" },
      { name: "MySQL" },
      { name: "Firebase" },
    ]
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "Postman" },
      { name: "Chrome DevTools" },
      { name: "Vercel" },
    ]
  },
  {
    title: "Version Control",
    icon: GitBranch,
    skills: [
      { name: "Git Workflow" },
      { name: "Branch Management" },
      { name: "Code Review" },
      { name: "CI/CD Basics" },
    ]
  },
  {
    title: "Other",
    icon: Shield,
    skills: [
      { name: "API Integration" },
      { name: "OAuth" },
      { name: "JWT" },
      { name: "Agile/Scrum" },
      { name: "Problem Solving" },
    ]
  }
];
