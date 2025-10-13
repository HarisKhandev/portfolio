"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Building } from "lucide-react";
import portfolioData from "@/data/portfolio.json";

export function ExperienceSection() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Work Experience
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My professional journey and the experiences that have shaped my
            career
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border"></div>

            <div className="space-y-12">
              {experience.map((job, index) => (
                <div key={index} className="relative flex items-start gap-8">
                  {/* Timeline Dot */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                      <Building className="h-8 w-8 text-primary-foreground" />
                    </div>
                  </div>

                  {/* Content */}
                  <Card className="flex-1 hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                          <CardTitle className="text-xl text-foreground">
                            {job.position}
                          </CardTitle>
                          <p className="text-lg font-semibold text-primary">
                            {job.company}
                          </p>
                        </div>
                        <Badge variant="secondary" className="w-fit">
                          <Calendar className="mr-2 h-4 w-4" />
                          {job.duration}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">
                        {job.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Education Section */}
          <div className="mt-20">
            <h3 className="text-2xl font-bold text-foreground text-center mb-8">
              Education
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h4 className="font-semibold text-foreground mb-2">
                  MPhil in Computer Science
                </h4>
                <p className="text-primary font-medium mb-2">
                  University of Management and Technology (UMT)
                </p>
                <p className="text-sm text-muted-foreground mb-4">
                  2018 - 2020
                </p>
                <p className="text-sm text-muted-foreground">
                  Specialized in advanced research areas including software
                  engineering, distributed systems, and modern web technologies.
                  Completed thesis focusing on scalable web applications.
                </p>
              </Card>

              <Card className="p-6">
                <h4 className="font-semibold text-foreground mb-2">
                  Bachelor in Information Technology
                </h4>
                <p className="text-primary font-medium mb-2">
                  Civil lines college
                </p>
                <p className="text-sm text-muted-foreground mb-4">
                  2012 - 2016
                </p>
                <p className="text-sm text-muted-foreground">
                  Built a strong foundation in programming, databases,
                  networking, and software development. Developed multiple
                  academic projects using Java, PHP, and early JavaScript
                  frameworks.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
