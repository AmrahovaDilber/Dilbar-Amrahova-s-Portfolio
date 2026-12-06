import { connectionType, NavlinkProps } from "../type/types";
import { MdOutlineEmail } from "react-icons/md";
import { SiLinkedin } from "react-icons/si";
import { FaGithub } from "react-icons/fa6";

export const skillGroups = [
  {
    title: "Frontend",
    items: [
      { name: "HTML", icon: "/html.png" },
      { name: "CSS", icon: "/cssic.webp" },
      { name: "JavaScript", icon: "/jsicon.png" },
      { name: "TypeScript", icon: "/typescript.png" },
      { name: "React", icon: "/react.webp" },
      { name: "Next.js", icon: "/nextjs.png" },
      { name: "Redux Toolkit", icon: "/redux.png" },
      { name: "Formik / Yup" },
    ],
  },
  {
    title: "Styling & UI",
    items: [
      { name: "Tailwind CSS", icon: "/tailwindd.svg" },
      { name: "Sass / SCSS", icon: "/sass.webp" },
      { name: "CSS Modules" },
      { name: "HeroUI" },
      { name: "Material UI" },
    ],
  },
  {
    title: "Backend & Databases",
    items: [
      { name: "Node.js (Express.js)", icon: "/node-js.png" },
      { name: "MongoDB & Mongoose" },
      { name: "JWT" },
      { name: "REST APIs" },
    ],
  },
  {
    title: "Testing",
    items: [
      { name: "Vitest" },
      { name: "Jest" },
      { name: "React Testing Library" },
    ],
  },
  {
    title: "Tools & DevOps",
    items: [
      { name: "Git", icon: "/git.png" },
      { name: "GitHub" },
      { name: "GitHub Actions (CI/CD)" },
      { name: "AWS" },
      { name: "Vercel" },
      { name: "Netlify" },
      { name: "Agile & Scrum" },
    ],
  },
];

export const connectionData: connectionType[] = [
  {
    id: 2,
    name: "Email",
    infor: "dilberamrahova1@gmail.com",
    icon: <MdOutlineEmail size={24} />,
    href: "mailto:dilberamrahova1@gmail.com",
  },
  {
    id: 3,
    name: "LinkedIn",
    infor: "Dilber Amrahova",
    icon: <SiLinkedin size={24} />,
    href: "https://www.linkedin.com/in/dilb%C9%99r-%C9%99mrahova",
  },
  {
    id: 4,
    name: "Github",
    infor: "Dilber Amrahova",
    icon: <FaGithub size={24} />,
    href: "https://github.com/AmrahovaDilber",
  },
];

export const educationData = [
  {
    date: "09/2022 – 05/2026",
    title: "Information Technology (Bachelor)",
    text: "Azerbaijan State University of Economics | Final GPA: 98.43/100",
  },
  {
    date: "02/2024 – 08/2024",
    title: "Front-end Development",
    text: "ATL Academy",
  },
  {
    date: "05/2023 – 11/2023",
    title: "Front-end Development",
    text: "IT HUB Azerbaijan | EPAM UpSkill",
  },
];

export const experienceData = [
  {
    date: "04/2026 – 12/2026",
    info: {
      company: "EPAM Systems",
      job: "Junior Software Engineer",
      description: [
        "Built location pages, dish and location carousels, and reservation flows for a restaurant booking app using React and TypeScript. Integrated REST APIs and wrote component tests with Vitest.",
        "Implemented login, registration, protected routes, a responsive dashboard, and a multi-step cost estimation form for ProjectCostAI, an AI-powered MVP.",
        "Developed digital registry services on the DRDP platform by building Form.io forms and integrating them with Camunda BPMN workflows.",
        "Completed EPAM's Software Engineering training and passed the Core JavaScript L2 Technical Check.",
      ],
    },
  },
  {
    date: "12/2025 – Present",
    info: {
      company: "Aplit",
      job: "Front-end Developer",
      description: [
        "Developed Login, Register, Home, and Profile features using React and TypeScript.",
        "Built reusable UI components, integrated REST APIs, and implemented token-based authentication.",
      ],
    },
  },
  {
    date: "02/2025 – 04/2026",
    info: {
      company: "MilliSoft",
      job: "Front-end Developer",
      description: [
        "Sensible Task Management System: developed features for task management, role-based access control, task assignments, real-time chat, notifications, and Kanban board workflow.",
        "MasterSchool: developed a fully responsive course presentation website using HTML, CSS, and JavaScript.",
        "MilliSoft Studio: built a responsive corporate website using Next.js, TypeScript, Tailwind CSS, and HeroUI, with multilingual support, EmailJS integration, and notifications.",
        "SM Business: developed a responsive multi-page business education website using HTML, Tailwind CSS, and JavaScript, with interactive elements, sliders, and functional forms.",
      ],
    },
  },
  {
    date: "12/2024 – 01/2025",
    info: {
      company: "Tripsee",
      job: "Front-end Developer",
      description: [
        "Built responsive UI and hotel search/filter features using Next.js, TypeScript, and Tailwind CSS.",
        "Integrated REST APIs and developed reusable frontend components based on Figma designs.",
      ],
    },
  },
];

export const projectsData = [
  {
    id: 1,
    title: "HerseyBurada",
    des: "HerseyBurada is a modern e-commerce platform that offers a seamless shopping experience. Users can browse products, add them to a cart, and proceed to checkout effortlessly.",
    image: "/herseyburada.png",
    icons: ["/react.webp", "/tailwindd.svg", "/Firebase.png",'/reacthookform.png',"/geminiai.png"],
    link: "https://herseyburada.netlify.app/",
  },
  {
    id: 2,
    title: "Ramadan",
    link: "https://ramadanwebsite.netlify.app/",
    image: "/ramadan.png",
    icons: ["/react.webp", "/css.png"],
    des: "Discover daily inspirational quotes, organize your month with our interactive planner, and explore essential information, community events, and more.",
  },

  {
    id: 3,
    title: "Dilber's Portfolio",
    link: "https://diberamrahova-portfolio.netlify.app/",
    image: "/portfolio.png",
    icons: ["/react.webp", "/sasaa.webp","/framermotion.png"],
    des: "A personal portfolio showcasing my projects, skills, and experience.It highlights key accomplishments, coding expertise, and includes a contact section for professional connections.",
  },
];


export const certificationsData = [
  {
    issuer: "EPAM Systems",
    title: "Core JS L2",
    date: "08/2026",
    link: "https://drive.google.com/file/d/13Teq-Ocz_tgd0JGn4lywPdERACb7PsrU/view",
  },
  {
    issuer: "Anthropic",
    title: "Claude Code 101",
    link: "https://verify.skilljar.com/c/3ciypw3np6to",
  },
  {
    issuer: "EPAM UpSkill",
    title: "Front-end Development",
    date: "11/2023",
    link: "https://certificates.epam.com/certificates/69624828-f004-4d7c-b3e6-570109b1433e",
  },
  {
    issuer: "IT HUB",
    title: "Front-end Development",
    link: "https://bit.ly/3NWD1HT",
  },
  {
    issuer: "Intern Intelligence",
    title: "Frontend Development",
    link: "https://drive.google.com/file/d/1vcdbT9yQ4DC6ZV8eG75wpvKhFeZxYUx0/view?usp=sharing",
  },
];

export const navLinks: NavlinkProps[] = [
  { href: "#home", title: "Home" },
  { href: "#about", title: "About" },
  { href: "#skills", title: "Skills" },
  { href: "#experience", title: "Experience" },
  { href: "#education", title: "Education" },
  { href: "#projects", title: "Projects" },
  { href: "#contact", title: "Contact" },
];
