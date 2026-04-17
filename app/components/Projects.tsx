"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useInView } from "framer-motion";

export default function Projects() {
  const ref = useRef(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [currentProject, setCurrentProject] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const projects = [
    {
      title: "TestAmplify (Frontend Dev)",
      description:
        "A comprehensive testing platform that empowers developers and QA teams with automated testing tools, real-time analytics, collaborative features, and an integrated learning management system to streamline both the software testing process and team skill development.",
      tech: ["Nextjs", "Tailwindcss", "Shadcn/UI", "React Query"],

      demo: "https://www.testamplify.com/",
      image: "/testamplify.png",
    },
    {
      title: "Penielsense Health Monitoring Platform (Fullstack Dev)",
      description:
        "Full-stack health-tech platform monitoring real-time vitals from smartwatches with AI-powered alerts and health summaries for abnormal readings.",
      tech: ["Next.js", "NestJS", "MongoDB", "OpenAI API", "Chart.js", "AWS"],

      demo: "https://www.penielsense.co.uk/",
      image: "/penielsense.png",
    },
    {
      title: "Fharmer Smart Offer System (Backend Dev)",
      description:
        "Agri-tech platform with secure REST APIs for offer negotiation and demand matching, featuring counter-offer workflows and microservices architecture.",
      tech: ["Node.js", "MongoDB", "JWT", "Docker", "GitHub Actions, Express"],

      demo: "https://www.fharmer.com/",
      image: "/fharmer.png",
    },
  ];

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length);
    setIsAutoPlaying(false); // Pause auto-play when manually navigating
  };

  const prevProject = () => {
    setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length);
    setIsAutoPlaying(false); // Pause auto-play when manually navigating
  };

  const goToProject = (index: number) => {
    setCurrentProject(index);
    setIsAutoPlaying(false); // Pause auto-play when manually navigating
  };

  // Auto-slide functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentProject((prev) => (prev + 1) % projects.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying, projects.length]);

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      nextProject();
    } else if (isRightSwipe) {
      prevProject();
    }
  };

  // Pause auto-play on hover/focus
  const handleMouseEnter = () => {
    setIsAutoPlaying(false);
  };

  const handleMouseLeave = () => {
    setIsAutoPlaying(true);
  };

  return (
    <section ref={ref} id="projects" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-3xl sm:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Featured Projects
          </motion.h2>
          <motion.p
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            A selection of projects showcasing skills and experience
          </motion.p>
        </motion.div>

        <motion.div
          className="relative max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {/* Carousel Container */}
          <div
            className="relative overflow-hidden rounded-lg"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <div
              ref={carouselRef}
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentProject * 100}%)` }}
            >
              {projects.map((project, index) => (
                <div key={index} className="w-full flex-shrink-0">
                  <Card className="mx-4 hover:shadow-xl transition-all duration-300 overflow-hidden h-full">
                    <div className="grid md:grid-cols-2 gap-0 h-full">
                      {/* Project Image */}
                      <div className="relative overflow-hidden h-full">
                        <Image
                          src={project.image || "/placeholder.svg"}
                          alt={project.title}
                          width={400}
                          height={320}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                      </div>

                      {/* Project Details */}
                      <div className="p-6 flex flex-col justify-between h-full">
                        <div className="flex-1">
                          <CardHeader className="p-0 mb-4">
                            <CardTitle className="text-2xl mb-2">
                              {project.title}
                            </CardTitle>
                            <CardDescription className="text-base leading-relaxed">
                              {project.description}
                            </CardDescription>
                          </CardHeader>

                          <div className="mb-6">
                            <h4 className="text-sm font-semibold mb-3 text-muted-foreground">
                              Technologies Used
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {project.tech.map((tech) => (
                                <Badge
                                  key={tech}
                                  variant="secondary"
                                  className="text-xs"
                                >
                                  {tech}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <Button asChild className="w-full">
                            <Link href={project.demo} target="_blank">
                              <ExternalLink className="h-4 w-4 mr-2" />
                              View Live Site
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
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-8 bg-background/80 backdrop-blur-sm hover:bg-background border shadow-lg"
            onClick={prevProject}
            disabled={currentProject === 0}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-8 bg-background/80 backdrop-blur-sm hover:bg-background border shadow-lg"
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
        </motion.div>
      </div>
    </section>
  );
}
