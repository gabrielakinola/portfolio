"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import gabriel from "@/public/profile_2.jpeg";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const coreStrengths = [
    "Full-Stack Development",
    "System Architecture",
    "Performance Optimization",
    "Team Leadership",
    "Agile Methodologies",
    "Problem Solving",
  ];

  return (
    <section ref={ref} id="about" className="py-20 bg-muted/30">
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
            About Me
          </motion.h2>
          <motion.p
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Passionate developer with 3+ years of experience, building scalable
            web applications
          </motion.p>
        </motion.div>

        <motion.div
          className="grid lg:grid-cols-2 gap-12 items-center"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <p className="text-lg leading-relaxed">
              Full-Stack Developer with 4+ years of experience delivering
              scalable, secure, and user-focused applications. Skilled across
              frontend and backend development, leveraging modern technologies
              such as React,Redux, Next.js, Node.js, and NestJS to build
              reliable products that solve real-world problems.
            </p>
            <p className="text-lg leading-relaxed">
              Committed to writing clean, maintainable code and applying best
              practices to ensure performance and scalability. Continuously
              exploring emerging technologies, from AI integrations to modern UI
              frameworks, to stay ahead in a rapidly evolving industry.
            </p>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Core Strengths</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {coreStrengths.map((skill) => (
                  <li key={skill} className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 1.0 }}
          >
            <motion.div
              className="relative"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-primary/20">
                <Image
                  src={gabriel}
                  alt="Akinola Gabriel Temitope"
                  width={320}
                  height={320}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full -z-10 blur-xl"></div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
