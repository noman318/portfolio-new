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
import { FaReact } from "react-icons/fa";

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
    icon: React.createElement(FaReact),
    date: "Sept 2022 - Feb 2024",
  },
  {
    title: "Full-Stack Developer",
    location: "Mumbai, MH",
    description:
      "Worked at Pyth 3D CAD, building interactive web applications using React, Next.js, TypeScript and Redux. Developed frontend features, integrated backend APIs and worked with Prisma, MySQL and Tailwind CSS.",
    icon: React.createElement(FaReact),
    date: "Feb 2024 - Oct 2024",
  },
  {
    title: "Frontend Developer",
    location: "Mumbai, MH",
    description:
      "Worked at Softcell Technologies, developing modern frontend applications using React, Next.js and TypeScript. Built reusable UI components, managed application state and implemented responsive interfaces using Tailwind CSS, Jotai and Ant Design.",
    icon: React.createElement(FaReact),
    date: "Oct 2024 - Sept 2025",
  },
  {
    title: "Application Developer",
    location: "Mumbai, MH",
    description:
      "Currently working at Ingenero Technologies on enterprise oil and gas infrastructure monitoring applications. Developing React-based dashboards using Vite, TypeScript, Recoil and Ant Design. Working on API integrations, real-time monitoring workflows, data visualization, reusable components, performance optimization and micro-frontend architecture.",
    icon: React.createElement(FaReact),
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

export const skillsData = [
  // Frontend
  "HTML5",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "React.js",
  "Next.js",
  "Vite",
  "Tailwind CSS",
  "Material UI",
  "Ant Design",

  // State Management
  "Redux Toolkit",
  "Recoil",
  "Jotai",

  // Backend
  "Node.js",
  "Express.js",
  "REST APIs",
  "Python",
  "Flask",

  // Databases & Storage
  "MongoDB",
  "Mongoose",
  "MySQL",
  "Prisma",
  "Redis",

  // DevOps & Cloud
  "AWS",
  "Microsoft Azure",
  "Docker",
  "Kubernetes",
  "Terraform",
  "Jenkins",
  "HashiCorp Vault",
  "Azure DevOps",
  "Argo CD",
  "Git",
  "GitHub",

  // AI Engineering
  "CrewAI",
  "AI Agents",
  "LLMs",
  "Prompt Engineering",
  "Ollama",
  "Claude Code",
  "Gemini",
  "Codex",
  "Co-Pilot",
  "Open Source LLMs",

  // Other Tools
  "TanStack Table",
  "Playwright",
  "Vitest",
] as const;
