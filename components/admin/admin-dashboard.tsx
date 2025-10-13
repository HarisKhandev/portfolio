"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LogOut, User, Briefcase, Code, Mail, Settings } from "lucide-react"
import { ProfileManager } from "./profile-manager"
import { ProjectManager } from "./project-manager"
import { SkillsManager } from "./skills-manager"
import { ExperienceManager } from "./experience-manager"
import portfolioData from "@/data/portfolio.json"

interface AdminDashboardProps {
  onLogout: () => void
}

export function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [data, setData] = useState(portfolioData)
  const [activeTab, setActiveTab] = useState("profile")

  const handleLogout = () => {
    localStorage.removeItem("portfolio-admin-auth")
    onLogout()
  }

  const updateData = (newData: typeof portfolioData) => {
    setData(newData)
    // In a real application, this would save to a database
    // For demo purposes, we'll save to localStorage
    localStorage.setItem("portfolio-data", JSON.stringify(newData))
  }

  useEffect(() => {
    // Load data from localStorage if available
    const savedData = localStorage.getItem("portfolio-data")
    if (savedData) {
      try {
        setData(JSON.parse(savedData))
      } catch (error) {
        console.error("Error loading saved data:", error)
      }
    }
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Settings className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Portfolio Admin</h1>
                <p className="text-sm text-muted-foreground">Manage your portfolio content</p>
              </div>
            </div>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data.projects.length}</div>
              <p className="text-xs text-muted-foreground">{data.projects.filter((p) => p.featured).length} featured</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Skill Categories</CardTitle>
              <Code className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data.skills.length}</div>
              <p className="text-xs text-muted-foreground">
                {data.skills.reduce((acc, skill) => acc + skill.technologies.length, 0)} technologies
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Work Experience</CardTitle>
              <User className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data.experience.length}</div>
              <p className="text-xs text-muted-foreground">positions</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Profile Status</CardTitle>
              <Mail className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">Active</div>
              <p className="text-xs text-muted-foreground">Last updated today</p>
            </CardContent>
          </Card>
        </div>

        {/* Management Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="experience">Experience</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="mt-6">
            <ProfileManager data={data} onUpdate={updateData} />
          </TabsContent>

          <TabsContent value="projects" className="mt-6">
            <ProjectManager data={data} onUpdate={updateData} />
          </TabsContent>

          <TabsContent value="skills" className="mt-6">
            <SkillsManager data={data} onUpdate={updateData} />
          </TabsContent>

          <TabsContent value="experience" className="mt-6">
            <ExperienceManager data={data} onUpdate={updateData} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
