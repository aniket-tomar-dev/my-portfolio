export interface Project {
  id: string;
  title: string;
  description: string;
  features: string[];
  techStack: string[];
  problemSolved: string;
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
}

export const projects: Project[] = [
  {
    id: "thexhuman",
    title: "The XHuman",
    description:
      "A sophisticated web application designed to enhance human experiences through technology. This platform combines modern design with powerful functionality.",
    features: [
      "User authentication and authorization",
      "Real-time data synchronization",
      "Responsive dashboard interface",
      "API integration with third-party services",
    ],
    techStack: ["React", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS"],
    problemSolved:
      "Streamlined complex user workflows into an intuitive interface, reducing task completion time by 40%.",
    liveUrl: "https://thexhuman.com",
    githubUrl: "https://github.com/VitalRooteGreen/vitalrootegreen-frontend",
  },
  {
    id: "chrome-extension",
    title: "Chrome Extension Project",

    description:
      "A productivity-enhancing Chrome extension that helps users manage their browsing experience more efficiently with smart features.",
    features: [
      "Browser action popup interface",
      "Local storage for user preferences",
      "Content script injection",
      "Cross-tab communication",
    ],
    techStack: ["JavaScript", "Chrome APIs", "HTML", "CSS", "Webpack"],
    problemSolved:
      "Automated repetitive browser tasks, saving users an average of 2 hours per week.",
    liveUrl: "#",
    githubUrl: "https://github.com/deepakvaishnav-dev/read-recall",
  },
  {
    id: "world-explorer",
    title: "World Explorer",
    description:
      "An interactive web application that allows users to explore countries and learn about different cultures, geography, and statistics.",
    features: [
      "Interactive world map",
      "Country information cards",
      "Search and filter functionality",
      "Responsive design for all devices",
    ],
    techStack: [
      "React",
      "TypeScript",
      "REST API",
      "Tailwind CSS",
      "Leaflet.js",
    ],
    problemSolved:
      "Made global information accessible and engaging through visual exploration.",
    liveUrl: "https://world-countries-explorer-orcin.vercel.app",
    githubUrl: "https://github.com/aniket-tomar-dev/world-countries-explorer",
  },
  {
    id: "task-manager",
    title: "Task Management Tool",
    description:
      "A comprehensive task management application with features for organizing, prioritizing, and tracking tasks effectively.",
    features: [
      "Drag-and-drop task organization",
      "Priority levels and due dates",
      "Progress tracking dashboard",
      "Collaborative features",
    ],
    techStack: ["React", "Node.js", "Express", "PostgreSQL", "Socket.io"],
    problemSolved:
      "Improved team productivity by providing a centralized task tracking solution.",
    liveUrl: "https://management-tool-lyart.vercel.app",
    githubUrl: "https://github.com/aniket-tomar-dev/Management-Tool",
  },
  {
    id: "html-css-projects",
    title: "HTML/CSS Mini Projects",
    description:
      "A collection of beautifully crafted HTML and CSS projects showcasing responsive design, animations, and modern UI patterns.",
    features: [
      "Responsive layouts",
      "CSS animations and transitions",
      "Modern UI components",
      "Cross-browser compatibility",
    ],
    techStack: ["HTML5", "CSS3", "JavaScript", "Sass", "Flexbox/Grid"],
    problemSolved:
      "Demonstrated strong foundation in core web technologies through practical implementations.",
    liveUrl: "#",
    githubUrl: "https://github.com/aniket-tomar-dev/html-css-projects",
  },
];
