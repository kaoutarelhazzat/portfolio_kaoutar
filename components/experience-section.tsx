"use client";

import React from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import Section from "./Section";

const experiences = [
  {
    title: "Mobile Developer Intern",
    company: "X CAPITAL",
    location: "Casablanca",
    period: "July 2025 – September 2025",
    description: [
      "Development of a mobile application for financial data analysis and news aggregation — Fintech Application.",
      "Implemented core features including watchlist, market data visualization, and portfolio tracking.",
      "Integrated RESTful APIs and optimized real-time updates for financial indicators.",
    ],
    technologies: ["React Native (Expo Router)", "Django REST API", "PostgreSQL"],
    color: "from-primary/70 to-blue-500",
  },
  {
    title: "ERP Developer Intern",
    company: "Secrétariat Général du Gouvernement",
    location: "Rabat",
    period: "July 2024 – September 2024",
    description: [
      "Creation of a stock management module for the internal ERP Odoo system.",
      "Automated inventory tracking and integrated supplier management workflows.",
      "Improved data integrity and reporting performance using PostgreSQL queries.",
    ],
    technologies: ["ERP Odoo", "Python (Django)", "PostgreSQL"],
    color: "from-blue-500 to-purple-500",
  },
  {
    title: "BI Analyst Intern",
    company: "ALTEN Maroc",
    location: "Rabat",
    period: "August 2023 – September 2023",
    description: [
      "Designed and built a Power BI dashboard for sales management and KPI visualization.",
      "Developed DAX measures and interactive visualizations to support decision-making.",
    ],
    technologies: ["Power BI", "Data Analysis"],
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Full Stack Developer Intern",
    company: "RADEEM",
    location: "Meknès",
    period: "August 2022 – September 2022",
    description: [
      "Developed a web platform for invoice management with task automation.",
      "Implemented authentication, CRUD operations, and a reporting module.",
    ],
    technologies: ["Django", "Linux", "SQL"],
    color: "from-orange-500 to-amber-400",
  },
];

const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30"
    >
      <div className="container mx-auto max-w-6xl">
        {/* === Header === */}
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">
          Professional <span className="text-primary">Experience</span>
        </h2>

        {/* === Timeline === */}
        <div className="relative max-w-6xl mx-auto">
          {/* Central Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 hidden md:block transform -translate-x-1/2" />

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row gap-8 items-center md:items-stretch ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline node */}
                <div className="absolute left-[calc(50%-0.75rem)] w-6 h-6 bg-secondary border-4 border-primary rounded-full hidden md:block z-10 animate-pulse" />

                {/* Experience Card */}
                <div
                  className={`md:w-[48%] ${
                    index % 2 === 0 ? "md:pr-10" : "md:pl-10"
                  }`}
                >
                  <div
                    className="bg-card/50 backdrop-blur p-8 rounded-2xl border border-border 
                               hover:border-primary/60 transition-all duration-500 
                               hover:shadow-primary/20 hover:shadow-xl hover:scale-[1.02]"
                  >
                    {/* Header */}
                    <div className="flex items-start gap-4 mb-4">
                      <div
                        className={`w-12 h-12 bg-gradient-to-br ${exp.color} rounded-lg flex items-center 
                                    justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform`}
                      >
                        <Briefcase className="text-white" size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-foreground mb-1">
                          {exp.title}
                        </h3>
                        <p className="text-primary font-semibold">
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    {/* Meta info */}
                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar size={16} />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={16} />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <ul className="space-y-2 mb-6">
                      {exp.description.map((item, i) => (
                        <li
                          key={i}
                          className="text-muted-foreground flex items-start gap-2 leading-relaxed"
                        >
                          <span className="text-primary mt-1">▹</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-primary/10 text-primary rounded-lg text-xs font-medium 
                                     border border-transparent hover:border-primary/40 transition-colors duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* === Closing Section === */}
        <div
          className="mt-20 text-center bg-card/50 backdrop-blur border border-primary/30 p-10 rounded-2xl 
                     hover:bg-card/70 transition-all duration-500 hover:shadow-lg hover:shadow-primary/20"
        >
          <h4 className="text-2xl font-bold text-foreground mb-3">
            Continuous Professional Growth
          </h4>
          <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Each experience helped me strengthen my technical expertise, enhance my
            problem-solving mindset, and foster collaboration, creativity, and leadership — 
            values I bring to every project I take on.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
