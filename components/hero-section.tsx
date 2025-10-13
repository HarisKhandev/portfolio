"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowDown,
  Download,
  Mail,
  Github,
  Linkedin,
  Code2,
  Sparkles,
} from "lucide-react";
import Image from "next/image";

export function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative bg-background overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-xl animate-float-gentle"></div>
        <div
          className="absolute top-40 right-20 w-24 h-24 bg-accent/10 rounded-full blur-lg animate-float-gentle"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-32 left-1/4 w-40 h-40 bg-primary/5 rounded-full blur-2xl animate-float-gentle"
          style={{ animationDelay: "4s" }}
        ></div>

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(8,145,178,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(8,145,178,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className={`space-y-8 ${mounted ? "animate-fade-in-up" : ""}`}>
            <div className="space-y-6">
              {/* Status badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                Available for new projects
              </div>

              {/* Main heading */}
              <div className="space-y-4">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-foreground leading-tight">
                  Hi, I'm <span className="text-gradient">Haris Khalid</span>
                </h1>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-muted-foreground">
                  Mern Stack Developer
                </h2>
              </div>

              {/* Description */}
              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                I craft exceptional digital experiences through clean code and
                innovative design. Specializing in modern web technologies and
                scalable applications that drive business growth.
              </p>

              {/* Tech stack indicators */}
              <div className="flex flex-wrap gap-3">
                {[
                  "React",
                  "Next.js",
                  "TypeScript",
                  "Tailwind",
                  "Node.js",
                  "Python",
                  "Express.js",
                  "PostgresSql",
                ].map((tech, index) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full border border-border"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={scrollToProjects}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover-lift group"
              >
                <Code2 className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                View My Work
                <ArrowDown className="ml-2 h-5 w-5 group-hover:translate-y-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={scrollToContact}
                className="border-2 border-primary/20 hover:border-primary hover:bg-primary/5 px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover-lift bg-transparent"
              >
                <Mail className="mr-2 h-5 w-5" />
                Get In Touch
              </Button>
            </div>

            {/* Social links */}
            <div className="flex gap-4 pt-4">
              {[
                {
                  icon: Github,
                  label: "GitHub",
                  href: "https://github.com/HarisKhandev",
                },
                {
                  icon: Linkedin,
                  label: "LinkedIn",
                  href: "http://linkedin.com/in/haris-khalid-81a1ba20b",
                },
                // { icon: Download, label: "Resume", href: "/resume.pdf" },
              ].map(({ icon: Icon, label, href }, index) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="ghost"
                    size="sm"
                    className="p-3 cursor-pointer hover:bg-primary/10 hover:text-primary rounded-xl transition-all duration-300 hover-lift"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="sr-only">{label}</span>
                  </Button>
                </a>
              ))}
            </div>
          </div>

          <div
            className={`flex justify-center lg:justify-end ${
              mounted ? "animate-slide-in-right" : ""
            }`}
          >
            <div className="relative group">
              {/* Main image container */}
              <div className="relative w-80 h-80 lg:w-96 lg:h-96">
                {/* Gradient border */}
                <div className="absolute inset-0 bg-gradient-primary rounded-3xl p-1 animate-glow-pulse">
                  <div className="w-full h-full rounded-3xl overflow-hidden bg-card">
                    <Image
                      // src="/professional-developer-avatar.png"
                      src="/haris-image.png"
                      alt="Alex Johnson - Full Stack Developer"
                      width={400}
                      height={400}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 bg-card border border-border rounded-2xl p-4 shadow-lg animate-float-gentle">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-semibold text-foreground">
                      Available
                    </span>
                  </div>
                </div>

                <div
                  className="absolute -bottom-6 -left-6 bg-card border border-border rounded-2xl p-4 shadow-lg animate-float-gentle"
                  style={{ animationDelay: "1s" }}
                >
                  <div className="flex items-center gap-2">
                    <Code2 className="w-5 h-5 text-primary" />
                    <span className="text-sm font-semibold text-foreground">
                      4+ Years
                    </span>
                  </div>
                </div>
              </div>

              {/* Background decoration */}
              <div className="absolute -inset-8 bg-gradient-primary opacity-20 rounded-full blur-3xl -z-10 animate-gradient-shift"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
