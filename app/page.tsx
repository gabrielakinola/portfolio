"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Download,
  Code2,
  Database,
  Wrench,
  Smartphone,
  Calendar,
  MapPin,
  Send,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [currentProject, setCurrentProject] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "skills", "projects", "experience", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length)
  }

  const prevProject = () => {
    setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length)
  }

  const goToProject = (index: number) => {
    setCurrentProject(index)
  }

  const skills = {
    Frontend: ["React.js", "Next.js", "JavaScript (ES6+)", "Tailwind CSS", "Shadcn/UI", "HTML5", "CSS3"],
    Backend: ["Node.js", "Express.js", "NestJS", "MongoDB", "PostgreSQL", "RESTful APIs"],
    "AI & Tools": ["OpenAI API", "GitHub Copilot", "ChatGPT", "Cursor IDE", "Claude"],
    "DevOps & Tools": ["Docker", "Git", "GitHub Actions", "AWS", "Postman", "Jira", "Trello"],
  }

  const projects = [
    {
      title: "Penielsense Health Monitoring Platform",
      description:
        "Full-stack health-tech platform monitoring real-time vitals from smartwatches with AI-powered alerts and health summaries for abnormal readings.",
      tech: ["Next.js", "NestJS", "MongoDB", "OpenAI API", "Chart.js"],
      github: "https://github.com/gabrielakinola",
      demo: "#",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      title: "Fharmer Smart Offer System",
      description:
        "Agri-tech platform with secure REST APIs for offer negotiation and demand matching, featuring counter-offer workflows and microservices architecture.",
      tech: ["Node.js", "MongoDB", "JWT", "Docker", "GitHub Actions"],
      github: "https://github.com/gabrielakinola",
      demo: "#",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      title: "CampusPay School Payment Platform",
      description:
        "Backend modules for school payment platform handling over ₦5M in monthly transactions with admin tools and secure authentication.",
      tech: ["Node.js", "Express.js", "MongoDB", "Third-party APIs"],
      github: "https://github.com/gabrielakinola",
      demo: "#",
      image: "/placeholder.svg?height=200&width=400",
    },
  ]

  const experience = [
    {
      title: "Frontend Developer",
      company: "Testamplify",
      period: "Nov 2024 - Present",
      location: "Lagos, Nigeria",
      achievements: [
        "Developed accessible, responsive UIs with React.js, Next.js, and Tailwind CSS, improving load speed by 30% and engagement by 25%",
        "Integrated RESTful APIs with Redux and React Query, enhancing real-time data flow and app performance",
        "Accelerated feature delivery by 20% using GitHub Copilot, Cursor IDE, and ChatGPT for code generation and debugging",
      ],
    },
    {
      title: "Full-Stack Developer (Contract)",
      company: "Penielsense",
      period: "Feb 2025 - Apr 2025",
      location: "Lagos, Nigeria (Remote)",
      achievements: [
        "Delivered a health-tech platform in 12 weeks to monitor real-time vitals from smartwatches using NestJs, MongoDB, and NextJs",
        "Integrated OpenAI API to generate AI-powered alerts and health summaries for abnormal readings",
        "Built a real-time admin dashboard with React.js and Chart.js, enabling live and historical data visualization",
      ],
    },
    {
      title: "Backend Developer (Contract)",
      company: "Fharmer",
      period: "Feb 2024 - Dec 2024",
      location: "Lagos, Nigeria",
      achievements: [
        "Designed and implemented secure REST APIs for agri-tech offer negotiation and demand matching",
        "Optimized MongoDB queries and schemas, cutting average read latency by 50%",
        "Set up CI/CD pipelines using GitHub Actions and Docker to automate deployments and testing",
      ],
    },
    {
      title: "Technical Mentor – JavaScript Full-Stack",
      company: "Gomycode",
      period: "Nov 2023 - Nov 2024",
      location: "Lagos, Nigeria",
      achievements: [
        "Mentored 30+ students in React, Node.js, Git, and software development best practices",
        "Delivered code reviews, workshops, and personalized guidance to boost project completion rates",
        "Contributed to curriculum development and student success initiatives",
      ],
    },
    {
      title: "Software Developer",
      company: "Cycuit Nigeria Ltd",
      period: "June 2022 - May 2023",
      location: "Lagos, Nigeria",
      achievements: [
        "Built backend modules for CampusPay, a school payment platform handling over ₦5M in monthly transactions",
        "Developed admin tools for school onboarding and transaction reconciliation",
        "Collaborated on third-party API integrations and implemented secure role-based authentication",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <span className="text-xl font-bold">Akinola Gabriel Temitope</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {["home", "about", "skills", "projects", "experience", "contact"].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors capitalize ${
                      activeSection === item
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-background border-b border-border">
              {["home", "about", "skills", "projects", "experience", "contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`block px-3 py-2 rounded-md text-base font-medium w-full text-left transition-colors capitalize ${
                    activeSection === item
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent_50%)]"></div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-in">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Akinola Gabriel Temitope
            </h1>
            <h2 className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground mb-6">Full-Stack Developer</h2>
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Delivering scalable, high-performance web platforms across fintech, health-tech, agri-tech, and edtech
              sectors. 3+ years of experience building real-time, user-centric solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="group">
                <Download className="mr-2 h-4 w-4 group-hover:animate-bounce" />
                Download Resume
              </Button>
              <Button variant="outline" size="lg" onClick={() => scrollToSection("contact")}>
                Get In Touch
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">About Me</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Passionate developer with 5+ years of experience building scalable web applications
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed">
                I'm a full-stack developer with a passion for creating exceptional digital experiences. With over 5
                years of experience, I specialize in modern web technologies and have a strong background in both
                frontend and backend development.
              </p>
              <p className="text-lg leading-relaxed">
                I believe in writing clean, maintainable code and staying up-to-date with the latest industry trends.
                When I'm not coding, you can find me contributing to open-source projects or exploring new technologies.
              </p>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Core Strengths</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    "Full-Stack Development",
                    "System Architecture",
                    "Performance Optimization",
                    "Team Leadership",
                    "Agile Methodologies",
                    "Problem Solving",
                  ].map((skill) => (
                    <li key={skill} className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="relative">
                <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-primary/20">
                  <Image
                    src="/placeholder.svg?height=320&width=320"
                    alt="Alex Johnson"
                    width={320}
                    height={320}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full -z-10 blur-xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Skills & Technologies</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A comprehensive toolkit for building modern applications
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Object.entries(skills).map(([category, skillList], index) => {
              const icons = {
                Frontend: <Code2 className="h-8 w-8" />,
                Backend: <Database className="h-8 w-8" />,
                Tools: <Wrench className="h-8 w-8" />,
                Mobile: <Smartphone className="h-8 w-8" />,
                "AI & Tools": <Wrench className="h-8 w-8" />,
                "DevOps & Tools": <Wrench className="h-8 w-8" />,
              }

              return (
                <Card key={category} className="group hover:shadow-lg transition-all duration-300">
                  <CardHeader className="text-center">
                    <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors">
                      {icons[category as keyof typeof icons]}
                    </div>
                    <CardTitle className="text-xl">{category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {skillList.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Featured Projects</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A selection of projects that showcase my skills and experience
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Carousel Container */}
            <div className="relative overflow-hidden rounded-lg">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentProject * 100}%)` }}
              >
                {projects.map((project, index) => (
                  <div key={index} className="w-full flex-shrink-0">
                    <Card className="mx-4 hover:shadow-xl transition-all duration-300 overflow-hidden">
                      <div className="grid md:grid-cols-2 gap-0">
                        {/* Project Image */}
                        <div className="relative overflow-hidden">
                          <Image
                            src={project.image || "/placeholder.svg"}
                            alt={project.title}
                            width={400}
                            height={300}
                            className="w-full h-64 md:h-full object-cover hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                        </div>

                        {/* Project Details */}
                        <div className="p-6 flex flex-col justify-between">
                          <div>
                            <CardHeader className="p-0 mb-4">
                              <CardTitle className="text-2xl mb-2">{project.title}</CardTitle>
                              <CardDescription className="text-base leading-relaxed">
                                {project.description}
                              </CardDescription>
                            </CardHeader>

                            <div className="mb-6">
                              <h4 className="text-sm font-semibold mb-3 text-muted-foreground">Technologies Used</h4>
                              <div className="flex flex-wrap gap-2">
                                {project.tech.map((tech) => (
                                  <Badge key={tech} variant="secondary" className="text-xs">
                                    {tech}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="flex gap-3">
                            <Button variant="outline" asChild className="flex-1 bg-transparent">
                              <Link href={project.github}>
                                <Github className="h-4 w-4 mr-2" />
                                View Code
                              </Link>
                            </Button>
                            <Button asChild className="flex-1">
                              <Link href={project.demo}>
                                <ExternalLink className="h-4 w-4 mr-2" />
                                Live Demo
                              </Link>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows */}
            <Button
              variant="outline"
              size="icon"
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-background/80 backdrop-blur-sm hover:bg-background"
              onClick={prevProject}
              disabled={currentProject === 0}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <Button
              variant="outline"
              size="icon"
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-background/80 backdrop-blur-sm hover:bg-background"
              onClick={nextProject}
              disabled={currentProject === projects.length - 1}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-8 space-x-2">
              {projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToProject(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentProject
                      ? "bg-primary scale-110"
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                />
              ))}
            </div>

            {/* Project Counter */}
            <div className="text-center mt-4">
              <span className="text-sm text-muted-foreground">
                {currentProject + 1} of {projects.length}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Work Experience</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              My professional journey and key accomplishments
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-border"></div>

            <div className="space-y-12">
              {experience.map((job, index) => (
                <div key={index} className="relative">
                  <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 w-3 h-3 bg-primary rounded-full border-4 border-background"></div>

                  <div className={`ml-12 md:ml-0 ${index % 2 === 0 ? "md:mr-1/2 md:pr-8" : "md:ml-1/2 md:pl-8"}`}>
                    <Card className="hover:shadow-lg transition-shadow duration-300">
                      <CardHeader>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                          <CardTitle className="text-xl">{job.title}</CardTitle>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4 mr-1" />
                            {job.period}
                          </div>
                        </div>
                        <div className="flex items-center text-muted-foreground">
                          <span className="font-medium">{job.company}</span>
                          <Separator orientation="vertical" className="mx-2 h-4" />
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {job.location}
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {job.achievements.map((achievement, i) => (
                            <li key={i} className="flex items-start">
                              <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                              <span className="text-sm">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Get In Touch</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Let's discuss your next project or opportunity
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-4">Let's work together</h3>
                <p className="text-muted-foreground mb-6">
                  I'm always interested in new opportunities and exciting projects. Whether you have a question or just
                  want to say hi, I'll try my best to get back to you!
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center">
                  <Mail className="h-5 w-5 mr-3 text-primary" />
                  <span>akinolagabrieltemitope@gmail.com</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-3 text-primary" />
                  <span>Lagos, Nigeria</span>
                </div>
              </div>

              <div className="flex space-x-4">
                <Button variant="outline" size="icon" asChild>
                  <Link href="https://github.com/gabrielakinola">
                    <Github className="h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="icon" asChild>
                  <Link href="https://linkedin.com/in/gabriel-akinola-7308181b6">
                    <Linkedin className="h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="icon" asChild>
                  <Link href="mailto:akinolagabrieltemitope@gmail.com">
                    <Mail className="h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Send me a message</CardTitle>
                <CardDescription>Fill out the form below and I'll get back to you as soon as possible.</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium">
                        Name
                      </label>
                      <Input id="name" placeholder="Your name" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">
                        Email
                      </label>
                      <Input id="email" type="email" placeholder="your.email@example.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium">
                      Subject
                    </label>
                    <Input id="subject" placeholder="What's this about?" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">
                      Message
                    </label>
                    <Textarea id="message" placeholder="Tell me about your project..." className="min-h-[120px]" />
                  </div>
                  <Button type="submit" className="w-full">
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-muted-foreground">
                © {new Date().getFullYear()} Akinola Gabriel Temitope. All rights reserved.
              </p>
            </div>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" asChild>
                <Link href="https://github.com/gabrielakinola">
                  <Github className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="https://linkedin.com/in/gabriel-akinola-7308181b6">
                  <Linkedin className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="mailto:akinolagabrieltemitope@gmail.com">
                  <Mail className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
