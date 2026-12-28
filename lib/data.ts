import blocksImg from "@/public/blocks.png";
import cpImg from "@/public/cp_img.png";
import mazadImg from "@/public/mazadv1.png";
import pedgogImg from "@/public/pedgog.png";
import princeEnggImg from "@/public/princeengg.png";
import azureDevOpsImg from "@/public/azure-devops-kubernetes-1x1.png";
import awsVaultImg from "@/public/aws-infrastructure-automation-1x1.png";
import docAgentImg from "@/public/vectorforge.png";
import vectorForgeImg from "@/public/docAnalyzerAgent.png";
import React from "react";
import { FaCube, FaLaptopCode, FaLayerGroup, FaOilWell } from "react-icons/fa6";
import type { IconType } from "react-icons";
import {
  SiAmazonaws,
  SiAntdesign,
  SiArgo,
  SiAzuredevops,
  SiCss3,
  SiDocker,
  SiExpress,
  SiFlask,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJenkins,
  SiKubernetes,
  SiMicrosoftazure,
  SiMongodb,
  SiMongoose,
  SiMui,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPlaywright,
  SiPrisma,
  SiPython,
  SiReact,
  SiReacttable,
  SiRecoil,
  SiRedis,
  SiRedux,
  SiTailwindcss,
  SiTerraform,
  SiTypescript,
  SiVault,
  SiVite,
  SiVitest,
} from "react-icons/si";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experiencesData = [
  {
    title: "Full-Stack Developer",
    location: "Mumbai, MH",
    description:
      "Worked at NeoSoft as a Full-Stack Developer, developing responsive web applications and REST APIs using React, Redux, TypeScript, Node.js, Mongoose and MongoDB. Focused on reusable components, application development and database integration.",
    icon: React.createElement(FaLayerGroup),
    date: "Sept 2022 - Feb 2024",
  },
  {
    title: "Full-Stack Developer",
    location: "Mumbai, MH",
    description:
      "Worked at Pyth 3D CAD, building interactive web applications using React, Next.js, TypeScript and Redux. Developed frontend features, integrated backend APIs and worked with Prisma, MySQL and Tailwind CSS.",
    icon: React.createElement(FaCube),
    date: "Feb 2024 - Oct 2024",
  },
  {
    title: "Frontend Developer",
    location: "Mumbai, MH",
    description:
      "Worked at Softcell Technologies, developing modern frontend applications using React, Next.js and TypeScript. Built reusable UI components, managed application state and implemented responsive interfaces using Tailwind CSS, Jotai and Ant Design.",
    icon: React.createElement(FaLaptopCode),
    date: "Oct 2024 - Sept 2025",
  },
  {
    title: "Application Developer",
    location: "Mumbai, MH",
    description:
      "Currently working at Ingenero Technologies on enterprise oil and gas infrastructure monitoring applications. Developing React-based dashboards using Vite, TypeScript, Recoil and Ant Design. Working on API integrations, real-time monitoring workflows, data visualization, reusable components, performance optimization and micro-frontend architecture.",
    icon: React.createElement(FaOilWell),
    date: "Sept 2025 - Present",
  },
] as const;

export const projectsData = [
  {
    title: "VectorForge - Image to SVG Converter",
    description:
      "A full-stack image and design-file conversion platform that transforms raster images and design formats into scalable SVG graphics. Includes advanced SVG editing capabilities and client-side/server-side processing workflows.",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Redis",
      "BullMQ",
      "Docker",
      "SVG Processing",
    ],
    imageUrl: vectorForgeImg,
    liveUrl: "#",
  },
  {
    title: "AI-Powered Document Analysis Agent",
    description:
      "An AI-powered document analysis application built with Python and CrewAI. Uses specialized AI agents and task orchestration to analyze documents, process information and generate structured insights.",
    tags: [
      "Python",
      "CrewAI",
      "LLMs",
      "AI Agents",
      "Prompt Engineering",
      "Document Processing",
    ],
    imageUrl: docAgentImg,
    liveUrl: "#",
  },
  {
    title: "Prince Engineers - Billing System",
    description:
      "A full-stack MERN billing SaaS application featuring invoice management, GST calculations, PDF generation, business management, role-based access control and email integrations.",
    tags: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux Toolkit",
      "Ant Design",
      "JWT",
      "Cloudinary",
    ],
    imageUrl: princeEnggImg,
    liveUrl: "https://prince-engineers-billing-system.onrender.com/",
  },
  {
    title: "Cloud Protect",
    description:
      "A multicloud services management platform designed to integrate AWS, Azure and GCP services into a unified management experience for enterprise infrastructure.",
    tags: [
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "AWS",
      "Azure",
      "Cloud Services",
    ],
    imageUrl: cpImg,
    liveUrl: "https://cloud-protect-app.com",
  },
  {
    title: "Blocks 2D Panel Optimizer",
    description:
      "A web application that optimizes cutting patterns for sheet materials, minimizing material waste and improving project planning through interactive optimization workflows.",
    tags: ["React", "Next.js", "TypeScript", "Node.js", "Express.js", "MySQL"],
    imageUrl: blocksImg,
    liveUrl: "https://cutnc.com/",
  },
  {
    title: "Pedgog App Services",
    description:
      "A workflow analysis platform for Delhi Police and CSC roles, featuring interactive dashboards, data visualization, workflow management and REST API integrations.",
    tags: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "Material UI",
    ],
    imageUrl: pedgogImg,
    liveUrl: "https://csc.pedgog.in/application",
  },
  {
    title: "Mazad Admin Bahrain",
    description:
      "An administrative dashboard for an auction platform, featuring data management, interactive tables, application workflows and enhanced administrative capabilities.",
    tags: ["React", "TypeScript", "Chakra UI", "TanStack Table", "CSS3"],
    imageUrl: mazadImg,
    liveUrl: "https://mazad.bh/",
  },
  {
    title: "AWS Infrastructure Automation",
    description:
      "Hands-on DevOps project implementing AWS infrastructure provisioning and secrets management using Terraform and HashiCorp Vault. Explored EC2, IAM, networking, AppRole authentication and automated infrastructure workflows.",
    tags: [
      "AWS",
      "Terraform",
      "HashiCorp Vault",
      "EC2",
      "IAM",
      "Docker",
      "DevOps",
    ],
    imageUrl: awsVaultImg,
    liveUrl: "#",
  },
  {
    title: "Azure DevOps and Kubernetes",
    description:
      "Hands-on cloud-native deployment practice involving Azure Kubernetes Service, Azure Container Registry, Azure DevOps pipelines and GitOps deployment workflows using Argo CD.",
    tags: [
      "Azure",
      "AKS",
      "Docker",
      "Kubernetes",
      "Azure DevOps",
      "ACR",
      "Argo CD",
    ],
    imageUrl: azureDevOpsImg,
    liveUrl: "#",
  },
] as const;

export type Skill = {
  name: string;
  icon?: IconType;
  // Leave out for black logos so they follow the text color in dark mode.
  color?: string;
  // Used when react-icons doesn't have the logo.
  image?: string;
  invertInDark?: boolean;
};

export type SkillGroup = {
  domain: string;
  summary: string;
  skills: Skill[];
};

export const skillsData: SkillGroup[] = [
  {
    domain: "Frontend",
    summary: "What you see and click",
    skills: [
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss3, color: "#1572B6" },
      { name: "JavaScript", icon: SiJavascript, color: "#E8C500" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "React.js", icon: SiReact, color: "#22B8DB" },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Vite", icon: SiVite, color: "#7C83FF" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Material UI", icon: SiMui, color: "#007FFF" },
      { name: "Ant Design", icon: SiAntdesign, color: "#1677FF" },
      { name: "Redux Toolkit", icon: SiRedux, color: "#8A5CD0" },
      { name: "Recoil", icon: SiRecoil, color: "#3578E5" },
      { name: "Jotai", image: "/skills/jotai.png" },
      { name: "TanStack Table", icon: SiReacttable, color: "#FF4154" },
    ],
  },
  {
    domain: "Backend",
    summary: "The logic behind the screen",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#4B9B45" },
      { name: "Express.js", icon: SiExpress },
      { name: "REST APIs" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "Flask", icon: SiFlask },
    ],
  },
  {
    domain: "Databases",
    summary: "Where information is stored",
    skills: [
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "Mongoose", icon: SiMongoose, color: "#C13C3C" },
      { name: "MySQL", icon: SiMysql, color: "#4A94C9" },
      { name: "Prisma", icon: SiPrisma },
      { name: "Redis", icon: SiRedis, color: "#DC382D" },
    ],
  },
  {
    domain: "DevOps & Cloud",
    summary: "Getting apps online and keeping them running",
    skills: [
      { name: "AWS", icon: SiAmazonaws, color: "#F29100" },
      { name: "Microsoft Azure", icon: SiMicrosoftazure, color: "#0078D4" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5" },
      { name: "Terraform", icon: SiTerraform, color: "#8C5AC8" },
      { name: "Jenkins", icon: SiJenkins, color: "#D24939" },
      { name: "HashiCorp Vault", icon: SiVault },
      { name: "Azure DevOps", icon: SiAzuredevops, color: "#0078D7" },
      { name: "Argo CD", icon: SiArgo, color: "#EF7B4D" },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub },
    ],
  },
  {
    domain: "AI",
    summary: "Tools that read, write and automate",
    skills: [
      { name: "CrewAI", image: "/skills/crewai.svg" },
      { name: "AI Agents" },
      { name: "LLMs" },
      { name: "Prompt Engineering" },
      { name: "Ollama", image: "/skills/ollama.svg", invertInDark: true },
      { name: "Claude Code", image: "/skills/claude.svg" },
      { name: "Gemini", image: "/skills/gemini.svg" },
      { name: "Codex", icon: SiOpenai },
      {
        name: "GitHub Copilot",
        image: "/skills/github-copilot.svg",
        invertInDark: true,
      },
      { name: "Open Source LLMs" },
    ],
  },
  {
    domain: "Testing",
    summary: "Catching bugs before users do",
    skills: [
      { name: "Playwright", icon: SiPlaywright, color: "#2EAD33" },
      { name: "Vitest", icon: SiVitest, color: "#6E9F18" },
    ],
  },
];
