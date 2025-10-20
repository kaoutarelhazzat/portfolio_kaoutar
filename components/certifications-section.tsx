"use client"

import { Card } from "@/components/ui/card"
import { Award } from "lucide-react"
import Link from "next/link"

const certifications = [
  { 
    name: "React Native", 
    provider: "Meta", 
    icon: "⚛️",
    link: "https://coursera.org/share/966950dffe611e8591ecc7c846072a31" 
  },
  { 
    name: "Containers with Docker/Kubernetes", 
    provider: "IBM", 
    icon: "🐳",
    link: "https://coursera.org/share/d75e4b8865adf9922ba07dfdf0553123"
  },
  { 
    name: "Virtual Networks in Azure", 
    provider: "Whizlabs", 
    icon: "☁️",
    link: "https://coursera.org/share/8abfe3d24181e1d5d83b3f1d9642bc25"
  },
  { 
    name: "Git & GitHub", 
    provider: "Google", 
    icon: "🔧",
    link: "https://coursera.org/share/d04dc6a0b3c0029d2ef2b17aa8bad569" 
  },
  { 
    name: "React Basics", 
    provider: "Meta", 
    icon: "⚛️",
    link: "https://coursera.org/share/776f3f5776997e78f20b5a90b02d30fc" 
  },
  { 
    name: "Java OOP", 
    provider: "University of Pennsylvania", 
    icon: "☕" 
  },
  { 
    name: "HTML5", 
    provider: "University of Michigan", 
    icon: "🌐",
    link: "https://coursera.org/share/fd53a2125330f4c3da2dbee39ccd074a"
  },
  { 
    name: "HTML/CSS/JS", 
    provider: "Johns Hopkins University", 
    icon: "💻",
    link: "https://coursera.org/verify/W6CC6WQ25B4T"
  },
  { 
    name: "SQL", 
    provider: "University of Colorado Boulder", 
    icon: "🗄️",
    link: "https://coursera.org/verify/4SZPEB3W572V"
  },
  { 
    name: "Arduino & C Programming", 
    provider: "UC Irvine", 
    icon: "🤖",
    link: "https://coursera.org/verify/6S8K3A2PJC5X"
  },
]

export function CertificationsSection() {
  return (
    <section id="certifications" className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">
          <span className="text-primary">Certifications</span> & Achievements
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {certifications.map((cert, index) => {
            const content = (
              <Card
                key={index}
                className="p-4 bg-card/50 backdrop-blur hover:bg-card/70 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/20 group cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <div className="text-2xl">{cert.icon}</div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm mb-1 leading-tight text-foreground group-hover:text-primary transition-colors">
                      {cert.name}
                    </h3>
                    <p className="text-xs text-muted-foreground">{cert.provider}</p>
                  </div>
                  <Award className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                </div>
              </Card>
            )

            return cert.link ? (
              <Link key={index} href={cert.link} target="_blank" rel="noopener noreferrer">
                {content}
              </Link>
            ) : (
              content
            )
          })}
        </div>
      </div>
    </section>
  )
}
