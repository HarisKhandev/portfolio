"use client";

import { Card, CardContent } from "@/components/ui/card";
import { ScrollAnimation } from "@/components/scroll-animations";
import { MapPin, Mail, Phone, Globe, User, Sparkles } from "lucide-react";
import Image from "next/image";
import portfolioData from "@/data/portfolio.json";

export function AboutSection() {
  const { profile } = portfolioData;

  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation animation="fadeInUp">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-4">
              <User className="w-4 h-4" />
              About Me
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-foreground mb-4">
              Get to Know Me
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover my background, skills, and passion for creating
              exceptional digital experiences
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <ScrollAnimation animation="fadeInLeft">
            <div className="space-y-6">
              <div className="relative group">
                {/* Gradient border around image */}
                <div className="absolute inset-0 bg-gradient-primary rounded-3xl p-1 animate-glow-pulse">
                  <div className="w-full h-full rounded-3xl overflow-hidden bg-card">
                    <Image
                      src={profile.avatar || "/placeholder.svg"}
                      alt={profile.name}
                      width={400}
                      height={400}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
                {/* Background decoration */}
                <div className="absolute -inset-8 bg-gradient-primary opacity-20 rounded-full blur-3xl -z-10 animate-gradient-shift"></div>
              </div>

              <Card className="card-modern hover-lift">
                <CardContent className="p-6 space-y-4">
                  {[
                    { icon: MapPin, label: profile.location },
                    { icon: Mail, label: profile.email },
                    { icon: Phone, label: profile.phone },
                    // { icon: Globe, label: profile.website },
                  ].map(({ icon: Icon, label }, index) => (
                    <div key={index} className="flex items-center gap-3 group">
                      <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                        <Icon className="h-4 w-4 text-primary group-hover:scale-110 transition-transform" />
                      </div>
                      <span className="text-muted-foreground group-hover:text-foreground transition-colors">
                        {label}
                      </span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </ScrollAnimation>

          <ScrollAnimation animation="fadeInRight">
            <div className="space-y-8">
              <div>
                <h3 className="text-3xl font-bold text-foreground mb-4">
                  {profile.title}
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {profile.bio}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-6">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <h4 className="text-2xl font-bold text-foreground">
                    What I Do
                  </h4>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    {
                      title: "Frontend Development",
                      description:
                        "Building modern, responsive, and accessible UIs with React, Next.js, and Tailwind CSS.",
                      icon: "💻",
                    },
                    {
                      title: "Backend Development",
                      description:
                        "Designing scalable REST APIs and GraphQL services with Node.js, Express, and MongoDB.",
                      icon: "⚙️",
                    },
                    {
                      title: "Database & APIs",
                      description:
                        "Crafting efficient data models, integrating third-party APIs, and managing MongoDB Atlas.",
                      icon: "🗄️",
                    },
                    {
                      title: "Performance Optimization",
                      description:
                        "Improving speed, SEO, and accessibility using best practices and modern tooling.",
                      icon: "⚡",
                    },
                    {
                      title: "Deployment & DevOps",
                      description:
                        "Deploying apps on Vercel, Netlify, or AWS with CI/CD pipelines and Docker.",
                      icon: "🚀",
                    },
                    {
                      title: "Collaboration & Tools",
                      description:
                        "Working with Git, GitHub, Agile workflows, and modern developer tooling.",
                      icon: "🤝",
                    },
                  ].map((service, index) => (
                    <ScrollAnimation
                      key={service.title}
                      animation="scaleIn"
                      delay={index * 100}
                    >
                      <Card className="p-6 card-modern hover-lift group">
                        <div className="flex items-start gap-2">
                          <div className="text-xl mt-1 group-hover:scale-125 transition-transform">
                            {service.icon}
                          </div>
                          <div>
                            <h5 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                              {service.title}
                            </h5>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {service.description}
                            </p>
                          </div>
                        </div>
                      </Card>
                    </ScrollAnimation>
                  ))}
                </div>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
}
