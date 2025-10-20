"use client"

import { Card } from "@/components/ui/card"
import { Code2, Database, Wrench, BarChart3, GitBranch } from "lucide-react"

const skillCategories = [
  {
    icon: Code2,
    title: "Languages",
    skills: ["Python", "Java", "C#", "C", "C++", "TypeScript", "PHP"],
  },
  {
    icon: Wrench,
    title: "Frameworks",
    skills: ["React Native (Expo)", "Django", "ASP.NET", "Spring Boot", "Swing"],
  },
  {
    icon: Database,
    title: "Databases",
    skills: ["PostgreSQL", "MySQL", "SQL Server", "Oracle"],
  },
  {
    icon: GitBranch,
    title: "Tools & Methods",
    skills: ["Docker", "Git", "CI/CD", "Agile Scrum", "UML", "Merise"],
  },
  {
    icon: BarChart3,
    title: "Data & BI",
    skills: ["Power BI", "Talend", "Excel", "Data Mining", "Big Data"],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">
          Technical <span className="text-primary">Skills</span>
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon
            return (
              <Card
                key={index}
                className="p-6 bg-card/50 backdrop-blur hover:bg-card/70 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/20 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 text-sm rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
