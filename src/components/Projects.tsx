"use client";

import React from "react";
import { ExternalLink, Github } from "lucide-react";
import {
  CardBody,
  CardContainer,
  CardItem,
} from "../components/UI/3Dcards.component";

const Projects: React.FC = () => {
  const projects = [
    {
      title: "Parkezy – Parking Booking System",
      description:
        "A real-time parking booking platform allowing users to reserve slots and owners to list spaces. Features an intuitive admin dashboard for managing availability.",
      tech: ["React", "NodeJS", "ExpressJS", "MongoDB", "Tailwind CSS"],
      icon: "🚗",
      category: "Full Stack",
      status: "In Development",
    },
    {
      title: "The Blueprint – Resume Creator",
      description:
        "An intuitive, web-based resume builder with dynamic form handling and content generation, enabling users to input and instantly format professional details.",
      tech: ["HTML", "CSS", "JavaScript"],
      icon: "📄",
      liveUrl: "https://the-blueprint-zj.netlify.app/",
      githubUrl: "#",
      category: "Frontend",
      status: "Live",
    },
    {
      title: "Car'O'Bar – Car Suggestion",
      description:
        "A sleek and intuitive frontend web application that finds your perfect car based on your preferences with a smart recommendation engine.",
      tech: ["HTML", "CSS", "JavaScript", "Firebase"],
      icon: "🚘",
      liveUrl: "https://car-o-bar-zj.netlify.app/",
      githubUrl: "#",
      category: "Frontend",
      status: "Live",
    },
    {
      title: "Student Grade Management System",
      description:
        "A comprehensive system for managing student grades with features for teachers to add, update, and track student performance with analytics dashboard.",
      tech: ["Python", "MySQL", "Tkinter"],
      icon: "📊",
      githubUrl: "#",
      category: "Desktop App",
      status: "Completed",
    },
    {
      title: "Weather Forecast App",
      description:
        "A responsive weather application that provides real-time weather data, 7-day forecasts, and location-based weather information with beautiful UI.",
      tech: ["JavaScript", "Weather API", "CSS3", "HTML5"],
      icon: "🌦️",
      liveUrl: "#",
      githubUrl: "#",
      category: "Frontend",
      status: "Completed",
    },
    {
      title: "E-Commerce Product Catalog",
      description:
        "A modern e-commerce product catalog with search functionality, filters, shopping cart, and responsive design for optimal user experience.",
      tech: ["React", "JavaScript", "Tailwind CSS", "LocalStorage"],
      icon: "🛒",
      liveUrl: "#",
      githubUrl: "#",
      category: "Frontend",
      status: "Completed",
    },
    {
      title: "Data Structures Visualizer",
      description:
        "An interactive web application for visualizing common data structures and algorithms with step-by-step animations for educational purposes.",
      tech: ["JavaScript", "Canvas API", "CSS3", "HTML5"],
      icon: "📚",
      liveUrl: "#",
      githubUrl: "#",
      category: "Educational",
      status: "In Progress",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            My Projects
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A showcase of my development journey, featuring web applications,
            systems, and tools built with modern technologies.
          </p>
        </div>

        {/* Projects Grid with 3D Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <CardContainer key={index} className="inter-var">
              <CardBody className="bg-white dark:bg-black dark:border-white/[0.2] border border-black/[0.1] rounded-xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 group/card">
                
                {/* Project Icon */}
                <CardItem
                  translateZ="50"
                  className="text-4xl mb-4 text-center"
                >
                  {project.icon}
                </CardItem>

                {/* Title */}
                <CardItem
                  translateZ="60"
                  className="text-xl font-bold text-gray-900 dark:text-white text-center"
                >
                  {project.title}
                </CardItem>

                {/* Category + Status */}
                <div className="flex justify-center gap-2 mt-2">
                  <span className="text-sm text-blue-600 dark:text-blue-400">
                    {project.category}
                  </span>
                  <span
                    className={`px-2 py-0.5 text-xs rounded-full ${
                      project.status === "Live"
                        ? "bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100"
                        : project.status === "In Development"
                        ? "bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-100"
                        : project.status === "In Progress"
                        ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100"
                        : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                {/* Description */}
                <CardItem
                  as="p"
                  translateZ="40"
                  className="text-gray-600 dark:text-gray-400 text-sm mt-3 leading-relaxed text-center"
                >
                  {project.description}
                </CardItem>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 justify-center mt-4">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex justify-center gap-6 mt-6">
                  {project.liveUrl && (
                    <CardItem
                      translateZ={20}
                      as="a"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </CardItem>
                  )}
                  {project.githubUrl && (
                    <CardItem
                      translateZ={20}
                      as="a"
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:underline"
                    >
                      <Github size={16} />
                      Code
                    </CardItem>
                  )}
                </div>
              </CardBody>
            </CardContainer>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
