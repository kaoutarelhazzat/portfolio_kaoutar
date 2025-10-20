"use client"

import { Button } from "@/components/ui/button"
import { Mail, Linkedin, Github, Download } from "lucide-react"
import Image from "next/image"

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20">
      <div className="container mx-auto max-w-4xl">
        <div className="flex flex-col items-center text-center space-y-8">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-br from-cyan-400 via-teal-400 to-cyan-500 rounded-full opacity-75 blur-xl group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden border-4 border-background shadow-2xl">
              <Image src="/images/profile.jpg" alt="Kaoutar EL HAZZAT" fill className="object-cover" priority />
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold gradient-text">Kaoutar EL HAZZAT</h1>
            <p className="text-xl sm:text-2xl text-gray-400 font-medium">
              Software Engineering Student | Data & AI Enthusiast
            </p>
          </div>

          <p className="text-base sm:text-lg text-gray-400 max-w-2xl leading-relaxed">
            5th year engineering student at EMSI Rabat, passionate about Data and Artificial Intelligence. Seeking to
            contribute to innovative projects in Machine Learning, Data Mining, Big Data, and Data Warehouse.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-400/10 transition-all duration-300"
              aria-label="GitHub Profile"
            >
              <Github className="h-5 w-5 text-gray-300" />
            </a>
            <a
              href="https://www.linkedin.com/in/kaoutar-el-hazzat-4b7b11252"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-400/10 transition-all duration-300"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="h-5 w-5 text-gray-300" />
            </a>
            <a
              href="mailto:elhazzatkaoutar@gmail.com"
              className="p-3 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-400/10 transition-all duration-300"
              aria-label="Email"
            >
              <Mail className="h-5 w-5 text-gray-300" />
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white border-0"
              asChild
            >
              <a href="#projects">View My Projects</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto bg-transparent border-cyan-400/30 text-cyan-400 hover:bg-cyan-400/10 hover:border-cyan-400"
              asChild
            >
              <a href="#contact">Contact Me</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto bg-transparent border-cyan-400/30 text-cyan-400 hover:bg-cyan-400/10 hover:border-cyan-400"
              asChild
            >
              <a href="/cv.pdf" download>
                <Download className="h-4 w-4 mr-2" />
                Download CV
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
