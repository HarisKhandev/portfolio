"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollAnimation } from "@/components/scroll-animations";
import { ExternalLink, Github, Star, ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";
import portfolioData from "@/data/portfolio.json";

export function ProjectsSection() {
  const { projects } = portfolioData;
  const [filter, setFilter] = useState<"all" | "featured">("all");

  const filteredProjects =
    filter === "featured"
      ? projects.filter((project) => project.featured)
      : projects;

  return (
    <section id="projects" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation animation="fadeInUp">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              My Work
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-foreground mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              A collection of projects that showcase my expertise in modern web
              development and innovative solutions
            </p>

            <div className="flex justify-center gap-3 mb-12">
              <Button
                variant={filter === "all" ? "default" : "ghost"}
                onClick={() => setFilter("all")}
                className={`rounded-xl px-6 py-2 font-semibold transition-all duration-300 ${
                  filter === "all"
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                All Projects ({projects.length})
              </Button>
              <Button
                variant={filter === "featured" ? "default" : "ghost"}
                onClick={() => setFilter("featured")}
                className={`rounded-xl px-6 py-2 font-semibold transition-all duration-300 ${
                  filter === "featured"
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <Star className="mr-2 h-4 w-4" />
                Featured ({projects.filter((p) => p.featured).length})
              </Button>
            </div>
          </div>
        </ScrollAnimation>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <ScrollAnimation
              key={project.id}
              animation="fadeInUp"
              delay={index * 100}
            >
              <Card className="group h-full card-modern hover-lift overflow-hidden">
                <div className="relative overflow-hidden">
                  <Image
                    src={
                      project.image ||
                      "/placeholder.svg?height=240&width=400&query=modern web application"
                    }
                    alt={project.title}
                    width={400}
                    height={240}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {project.featured && (
                    <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground border-0 font-semibold">
                      <Star className="mr-1 h-3 w-3" />
                      Featured
                    </Badge>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                <CardHeader className="pb-3">
                  <CardTitle className="text-xl text-card-foreground group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4 flex-1 flex flex-col">
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="text-xs bg-muted text-muted-foreground border border-border hover:bg-primary/10 hover:text-primary transition-colors"
                      >
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 3 && (
                      <Badge
                        variant="secondary"
                        className="text-xs bg-muted text-muted-foreground border border-border"
                      >
                        +{project.technologies.length - 3}
                      </Badge>
                    )}
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="flex-1 text-primary hover:bg-primary/10 hover:text-primary font-medium rounded-lg"
                      asChild
                    >
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live Demo
                      </a>
                    </Button>
                    {project?.githubUrl && (
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-muted-foreground hover:bg-muted hover:text-foreground rounded-lg"
                        asChild
                      >
                        <a
                          href={project?.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </ScrollAnimation>
          ))}
        </div>

        <ScrollAnimation animation="fadeInUp" delay={200}>
          <div className="mt-16 text-center">
            <div className="bg-gradient-primary rounded-3xl p-8 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4">
                  Interested in working together?
                </h3>
                <p className="text-white/90 mb-6 max-w-md mx-auto">
                  I'm always open to discussing new opportunities and exciting
                  projects.
                </p>
                <Button
                  variant="secondary"
                  className="bg-white text-primary hover:bg-white/90 px-8 py-3 rounded-xl font-semibold hover-lift"
                >
                  Let's Talk
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full blur-xl"></div>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
