"use client"

import { GraduationCap, Globe } from "lucide-react"
import { Card } from "@/components/ui/card"

const education = [
  {
    year: "2023 - Present",
    degree: "Engineering in Informatics & Networks",
    school: "EMSI Rabat",
    description: "Preparing for PFE internship starting February 2026",
  },
  {
    year: "2021 - 2023",
    degree: "Preparatory Classes in Industrial Engineering & Automation",
    school: "EMSI Rabat",
    description: "Foundation in engineering principles and computer science",
  },
  {
    year: "2020 - 2021",
    degree: "Baccalauréat Physique Chimie",
    school: "Lycée Draoui, Meknès",
    description: "Focus on Physics and Chemistry",
  },
]

const languages = [
  { name: "Arabic", level: "Native" },
  { name: "French", level: "Fluent" },
  { name: "English", level: "Good" },
]

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary">Me</span>
        </h2>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
              5th year engineering student in Computer Science and Networks at EMSI, preparing for a final-year
              internship (PFE) starting February 2026.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
              Driven by a strong passion for Data and Artificial Intelligence, I aim to leverage my skills to contribute
              to innovative, high-value projects, particularly in Machine Learning, Data Mining, Big Data, and Data
              Warehousing.
            </p>

            <Card className="p-6 bg-card/50 backdrop-blur">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Globe className="h-5 w-5 text-primary" />
                Languages
              </h3>
              <div className="space-y-3">
                {languages.map((lang) => (
                  <div key={lang.name} className="flex justify-between items-center">
                    <span className="font-medium">{lang.name}</span>
                    <span className="text-sm text-muted-foreground">{lang.level}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-primary" />
              Education Timeline
            </h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <Card
                  key={index}
                  className="p-6 bg-card/50 backdrop-blur hover:bg-card/70 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/20"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-primary" />
                    <div className="flex-1">
                      <div className="text-sm text-primary font-medium mb-1">{edu.year}</div>
                      <h4 className="text-lg font-semibold mb-1">{edu.degree}</h4>
                      <p className="text-sm text-muted-foreground mb-2">{edu.school}</p>
                      <p className="text-sm text-muted-foreground">{edu.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
