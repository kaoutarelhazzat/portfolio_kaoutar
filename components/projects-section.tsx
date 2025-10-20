"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Smartphone, Globe, Database, Stethoscope } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    title: "Fintech Mobile App",
    company: "X CAPITAL",
    description: "Mobile application for financial data analysis and news aggregation with real-time updates.",
    category: "Mobile",
    icon: Smartphone,
    stack: ["React Native", "Expo Router", "Django", "PostgreSQL"],
    image: "/XCAPITAL.png"
    },
  {
    title: "ERP Stock Management",
    company: "Government",
    description: "Comprehensive stock management module integrated with Odoo ERP system.",
    category: "Web",
    icon: Database,
    stack: ["Odoo", "Python", "PostgreSQL"],
    image: "/SGG.jpg",
    link: "https://github.com/kaoutarelhazzat/OdooProject.git"
  },
  {
  title: "Hotel Management System",
  company: "Academic Project – EMSI",
  description:
    "Web application for hotel management built with ASP.NET Core MVC, designed to streamline reservations, client management, and service coordination while enhancing customer experience.",
  category: "Web",
  icon: Globe,
  stack: ["ASP.NET Core MVC", "C#", "SQL Server", "Entity Framework"],
  image: "/Hotel.png",
  link: "https://github.com/kaoutarelhazzat/GestionHotel.git",
},
{
  title: "Data Warehouse & Power BI Dashboard",
  company: "Academic Project – EMSI",
  description:
    "Analytical solution for construction project tracking with ETL pipelines and interactive dashboards.",
  category: "Data",
  icon: Database,
  stack: ["Talend", "Power BI", "PostgreSQL", "ETL"],
  image: "/dashboard.png",
  features: [
    "Automated ETL integration",
    "Interactive dashboards",
    "Real-time performance insights"
  ],
},
{
  title: "Banking Account Management System",
  company: "Academic Project – EMSI",
  description:
    "Spring Boot application managing accounts, transactions, and credit operations with a secure backend architecture.",
  category: "Web",
  icon: Database,
  stack: ["Java", "Spring Boot", "MySQL", "Bootstrap"],
  image: "/Bankati.jpg",
  link: "https://github.com/kaoutarelhazzat/Banking-Management-project.git", 
  features: [
    "Account and transaction management",
    "Credit and debit operations",
    "Authentication layer",
  ],
},
  {
  title: "Quiz App Project",
  company: "Academic Project – EMSI",
  description:
    "Mobile application for interactive general knowledge quizzes featuring category-based questions, scoring system, and offline data storage with Room Database.",
  category: "Mobile",
  icon: Smartphone,
  stack: ["Java", "Android Studio", "XML", "Room Database"],
  image: "/quiz.png",
  link: "https://github.com/kaoutarelhazzat/QuizAppProject-Public.git",
  features: [
    "Multiple-choice quizzes with category selection",
    "Timer and scoring system for each session",
    "Offline data persistence using Room Database",
    "Result summary and performance tracking",
  ],
},
  {
    title: "Dental Clinic Management",
    company: "Academic Project",
    description: "Desktop application for managing dental clinic operations and patient records.",
    category: "Desktop",
    icon: Stethoscope,
    stack: ["Java", "Swing", "MySQL"],
    image: "/dent.jpg",
    link: "https://github.com/kaoutarelhazzat/Dental-Clinic-Management-App-Public.git",

  },
  {
    title: "Sales Dashboard",
    company: "ALTEN Maroc",
    description: "Interactive Power BI dashboard for sales monitoring and KPI visualization.",
    category: "Data",
    icon: Database,
    stack: ["Power BI", "Data Analysis"],
    image: "/ALTEN.png",
  }




]

const categories = ["All", "Web", "Mobile", "Data", "Desktop"]

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  return (
    <section
      id="projects"
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30"
    >
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className="rounded-full"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => {
            const Icon = project.icon
            return (
              <Card
                key={index}
                className="overflow-hidden bg-card/50 backdrop-blur hover:bg-card/70 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/20 group"
              >
                {/* Image Preview */}
                <div className="relative h-48 w-full overflow-hidden rounded-t-2xl">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-80"></div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <a
                      href={project.link || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
                    </a>
                  </div>

                  <h3 className="text-xl font-semibold mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-primary mb-3">{project.company}</p>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 text-xs rounded-full bg-primary/10 text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
