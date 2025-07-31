"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Calendar, MapPin } from "lucide-react";

export default function Experience() {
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
  ];

  return (
    <section id="experience" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Work Experience
          </h2>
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

                <div
                  className={`ml-12 md:ml-0 ${
                    index % 2 === 0 ? "md:mr-1/2 md:pr-8" : "md:ml-1/2 md:pl-8"
                  }`}
                >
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
                        <Separator
                          orientation="vertical"
                          className="mx-2 h-4"
                        />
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
  );
}
