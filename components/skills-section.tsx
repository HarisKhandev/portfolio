"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Code, Database, Palette, Wrench } from "lucide-react";
import portfolioData from "@/data/portfolio.json";

export function SkillsSection() {
  const { skills } = portfolioData;

  const skillIcons = {
    Frontend: Code,
    Backend: Database,
    "UI/UX": Palette,
    "Tools & Others": Wrench,
  };

  const skillLevels = {
    React: 95,
    "Next.js": 90,
    TypeScript: 85,
    "Tailwind CSS": 90,
    // "Vue.js": 75,
    "Node.js": 85,
    Express: 80,
    Python: 50,
    PostgreSQL: 75,
    MongoDB: 75,
    Git: 80,
    Docker: 60,
    // AWS: 65,
    Vercel: 75,
    Figma: 80,
  };

  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Skills & Expertise
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and proficiency
            levels
          </p>
        </div>

        {/* Skills Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skills.map((skillCategory, index) => {
            const IconComponent =
              skillIcons[skillCategory.category as keyof typeof skillIcons] ||
              Code;

            return (
              <Card
                key={skillCategory.category}
                className="group hover:shadow-lg transition-all duration-300"
              >
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 transition-colors">
                    <IconComponent className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">
                    {skillCategory.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {skillCategory.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Skill Proficiency Bars */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-foreground text-center mb-8">
            Proficiency Levels
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(skillLevels).map(([skill, level]) => (
              <div key={skill} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-foreground">{skill}</span>
                  <span className="text-sm text-muted-foreground">
                    {level}%
                  </span>
                </div>
                <Progress value={level} className="h-2" />
              </div>
            ))}
          </div>
        </div>

        {/* Additional Skills */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-8">
            Additional Competencies
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 text-center">
              <h4 className="font-semibold text-foreground mb-2">
                Responsive Design
              </h4>
              <p className="text-sm text-muted-foreground">
                Mobile-first approach with cross-browser compatibility
              </p>
            </Card>
            <Card className="p-6 text-center">
              <h4 className="font-semibold text-foreground mb-2">
                API Development
              </h4>
              <p className="text-sm text-muted-foreground">
                Designing and integrating RESTful APIs with Express and MongoDB
              </p>
            </Card>
            <Card className="p-6 text-center">
              <h4 className="font-semibold text-foreground mb-2">Testing</h4>
              <p className="text-sm text-muted-foreground">
                Writing and executing unit and integration tests with modern
                frameworks
              </p>
            </Card>
            <Card className="p-6 text-center">
              <h4 className="font-semibold text-foreground mb-2">
                State Management
              </h4>
              <p className="text-sm text-muted-foreground">
                Managing complex app state with Redux, Context API, and React
                Query
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
