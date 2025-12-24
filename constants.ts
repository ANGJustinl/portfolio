import { Experience, Project, SkillGroup, ContactInfo } from './types';

export const COLORS = {
  page: '#FDFBF7',      // Cream / Warm Paper
  sidebar: '#84A98C',   // Sage Green
  sidebarDark: '#52796F', // Darker Sage for contrast
  textPrimary: '#2F3E46', // Charcoal
  textSecondary: '#52796F', // Muted Green/Grey
  accent: '#E9C46A',    // Mustard
  white: '#FFFFFF',
};

export const CONTACT: ContactInfo = {
  email: "angjustinl@gmail.com",
  phone: "+86 18149495601",
  location: "Xi'an, China",
  github: "github.com/angjustinl",
  linkedin: "", 
  website: "angforever.top",
};

export const SKILLS: SkillGroup[] = [
  {
    category: "Engineering",
    items: ["Python", "Golang", "Lua", "TypeScript / React", "Linux / Docker", "Git / CI/CD"]
  },
  {
    category: "AI & Research",
    items: ["PyTorch", "Agent Architecture(Dify/LangChain)", "LLM Fine-tuning (LoRA)", "RAG", "Prompt Engineering"]
  }
];

export const EXPERIENCE: Experience[] = [
  {
    id: "1",
    role: "Materials Science & AI",
    company: "Qinghai University",
    period: "2024 — Present",
    description: "Majoring in Materials Science and Engineering while leading research in Embedded AI.",
    achievements: [
      "Won 2nd Prize in GOSIM CHINA 2024 Super Agent Programming Competition.",
      "Member of the College's Embedded Artificial Intelligence Laboratory and AI Workshop.",
      "Serving as Innovation and Entrepreneurship Coordinator for the School of Mechanical Engineering."
    ]
  },
  {
    id: "2",
    role: "Robotics Team Lead",
    company: "Xi'an High-Tech No.1 HS",
    period: "2021 — 2024",
    description: "Provincial Model School. Served as lead programmer for the AtHome service robot club.",
    achievements: [
      "Led the team to win 2nd place in RoboCup 2023 @HomeEDU International Competition.",
      "Awarded 'Outstanding Student' and 'Technology Creation Star'.",
      "Deputy Director of Students' Living Department, Student Union."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "asf",
    title: "ASFConnector",
    category: "Python / Library",
    description: "Modern async Python interface for ArchiSteamFarm. Built from first principles using Pydantic v2 and httpx to ensure type safety and high-performance async capabilities.",
    tech: ["Python", "Pydantic v2", "httpx", "Asyncio"],
    link: "https://github.com/ANGJustinl/ASFConnector",
    colorHex: "#264653" // Charcoal
  },
  {
    id: "synhome",
    title: "SynHome",
    category: "IoT / Automation",
    description: "High-efficiency smart home control system implementing device state synchronization and parsing of complex IoT communication protocols.",
    tech: ["Python", "MQTT", "HTTP", "Automation"],
    link: "https://github.com/ANGJustinl/SynHome",
    colorHex: "#E76F51" // Burnt Sienna
  },
  {
    id: "gcxl",
    title: "gcxl 2025 archive",
    category: "Robotics / Comp",
    description: "Codebase for the 2025 Engineering Training Competition, featuring motion sequencing for logistics scenarios.",
    tech: ["Python/C++", "Motion Control", "Sensor Fusion"],
    link: "https://github.com/ANGJustinl/gcxl_2025",
    colorHex: "#2A9D8F" // Persian Green
  },
  {
    id: "rospy",
    title: "Robocup 2022 archive",
    category: "Computer Vision",
    description: "Real-time object detection system linking YOLO inference (Paddle) with ROS nodes to translate visual data into robot control signals.",
    tech: ["Python", "ROS", "YOLO", "OpenCV"],
    link: "https://github.com/ANGJustinl/Rospy_Yolo_2023",
    colorHex: "#F4A261" // Sandy Brown
  },
  {
    id: "fintech",
    title: "2025 FinTechathon archive",
    category: "FinTech / AI",
    description: "Hackathon entry leveraging LangChain and Pandas for intelligent financial data analysis and automated reporting.",
    tech: ["Python", "Pandas", "Langchain"],
    link: "https://github.com/ANGJustinl/2025_FinTechathon",
    colorHex: "#457B9D" // Celadon Blue
  },
  {
    id: "pathmind",
    title: "PathMind",
    category: "EdTech / Platform",
    description: "Adaptive learning platform providing personalized study path planning and dynamic self-testing capabilities.",
    tech: ["FastAPI", "Gradio", "React", "Python"],
    link: "https://github.com/ANGJustinl/PathMind",
    colorHex: "#E9C46A" // Mustard
  },
  {
    id: "aitools",
    title: "AI Image Toolflows",
    category: "GenAI Tools",
    description: "Automated workflow toolset for post-processing and managing AI-generated imagery.",
    tech: ["React", "Node.js", "WebGL"],
    link: "https://github.com/ANGJustinl/AI_Image_Toolflows",
    colorHex: "#BC4749" // Muted Red
  },
  {
    id: "benthic",
    title: "Benthic",
    category: "Web Game",
    description: "A pure React implementation of a static web game, exploring component-based state management and interactivity.",
    tech: ["React", "Node.js"],
    link: "https://github.com/ANGJustinl/benthic",
    colorHex: "#1D3557" // Prussian Blue
  },
  {
    id: "steamwidget",
    title: "Steam Profile Widgets",
    category: "Web Component",
    description: "A drop-in web component that fetches and visualizes Steam user profile data via REST API.",
    tech: ["JavaScript", "HTML/CSS", "REST API"],
    link: "https://github.com/ANGJustinl/steam_profile_widget",
    colorHex: "#4A4E69" // Dark Lavender
  }
];