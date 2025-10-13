"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Plus, Edit, Trash2, Save, X, Star } from "lucide-react"

interface ProjectManagerProps {
  data: any
  onUpdate: (data: any) => void
}

export function ProjectManager({ data, onUpdate }: ProjectManagerProps) {
  const [projects, setProjects] = useState(data.projects)
  const [editingProject, setEditingProject] = useState<any>(null)
  const [isAddingNew, setIsAddingNew] = useState(false)

  const emptyProject = {
    id: "",
    title: "",
    description: "",
    image: "/placeholder.svg?height=300&width=500",
    technologies: [],
    liveUrl: "",
    githubUrl: "",
    featured: false,
  }

  const handleSave = () => {
    const updatedData = { ...data, projects }
    onUpdate(updatedData)
    alert("Projects updated successfully!")
  }

  const handleAddProject = () => {
    setEditingProject({ ...emptyProject, id: Date.now().toString() })
    setIsAddingNew(true)
  }

  const handleEditProject = (project: any) => {
    setEditingProject({ ...project })
    setIsAddingNew(false)
  }

  const handleSaveProject = () => {
    if (isAddingNew) {
      setProjects([...projects, editingProject])
    } else {
      setProjects(projects.map((p: any) => (p.id === editingProject.id ? editingProject : p)))
    }
    setEditingProject(null)
    setIsAddingNew(false)
  }

  const handleDeleteProject = (id: string) => {
    if (confirm("Are you sure you want to delete this project?")) {
      setProjects(projects.filter((p: any) => p.id !== id))
    }
  }

  const handleTechnologyAdd = (tech: string) => {
    if (tech.trim() && !editingProject.technologies.includes(tech.trim())) {
      setEditingProject({
        ...editingProject,
        technologies: [...editingProject.technologies, tech.trim()],
      })
    }
  }

  const handleTechnologyRemove = (tech: string) => {
    setEditingProject({
      ...editingProject,
      technologies: editingProject.technologies.filter((t: string) => t !== tech),
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-bold">Manage Projects</h3>
        <div className="flex gap-2">
          <Button onClick={handleAddProject}>
            <Plus className="mr-2 h-4 w-4" />
            Add Project
          </Button>
          <Button onClick={handleSave} variant="outline">
            <Save className="mr-2 h-4 w-4" />
            Save All Changes
          </Button>
        </div>
      </div>

      {/* Project Editor Modal */}
      {editingProject && (
        <Card className="border-2 border-primary">
          <CardHeader>
            <CardTitle>{isAddingNew ? "Add New Project" : "Edit Project"}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Project Title</Label>
                <Input
                  id="title"
                  value={editingProject.title}
                  onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                  placeholder="Project name"
                />
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="featured"
                  checked={editingProject.featured}
                  onCheckedChange={(checked) => setEditingProject({ ...editingProject, featured: checked })}
                />
                <Label htmlFor="featured" className="flex items-center gap-2">
                  <Star className="h-4 w-4" />
                  Featured Project
                </Label>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={editingProject.description}
                onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                placeholder="Describe your project..."
                rows={3}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="liveUrl">Live URL</Label>
                <Input
                  id="liveUrl"
                  value={editingProject.liveUrl}
                  onChange={(e) => setEditingProject({ ...editingProject, liveUrl: e.target.value })}
                  placeholder="https://your-project.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="githubUrl">GitHub URL</Label>
                <Input
                  id="githubUrl"
                  value={editingProject.githubUrl}
                  onChange={(e) => setEditingProject({ ...editingProject, githubUrl: e.target.value })}
                  placeholder="https://github.com/user/repo"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Technologies</Label>
              <div className="flex flex-wrap gap-2 mb-2">
                {editingProject.technologies.map((tech: string) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="cursor-pointer"
                    onClick={() => handleTechnologyRemove(tech)}
                  >
                    {tech} <X className="ml-1 h-3 w-3" />
                  </Badge>
                ))}
              </div>
              <Input
                placeholder="Add technology (press Enter)"
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    handleTechnologyAdd(e.currentTarget.value)
                    e.currentTarget.value = ""
                  }
                }}
              />
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setEditingProject(null)}>
                Cancel
              </Button>
              <Button onClick={handleSaveProject}>{isAddingNew ? "Add Project" : "Save Changes"}</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Projects List */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project: any) => (
          <Card key={project.id} className="group">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  {project.featured && (
                    <Badge className="mt-1">
                      <Star className="mr-1 h-3 w-3" />
                      Featured
                    </Badge>
                  )}
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button size="sm" variant="ghost" onClick={() => handleEditProject(project)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => handleDeleteProject(project.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{project.description}</p>
              <div className="flex flex-wrap gap-1 mb-3">
                {project.technologies.slice(0, 3).map((tech: string) => (
                  <Badge key={tech} variant="outline" className="text-xs">
                    {tech}
                  </Badge>
                ))}
                {project.technologies.length > 3 && (
                  <Badge variant="outline" className="text-xs">
                    +{project.technologies.length - 3}
                  </Badge>
                )}
              </div>
              <div className="flex gap-2">
                {project.liveUrl && (
                  <Button size="sm" variant="outline" asChild>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      Live
                    </a>
                  </Button>
                )}
                {project.githubUrl && (
                  <Button size="sm" variant="outline" asChild>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      Code
                    </a>
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
