"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Save, X } from "lucide-react"

interface SkillsManagerProps {
  data: any
  onUpdate: (data: any) => void
}

export function SkillsManager({ data, onUpdate }: SkillsManagerProps) {
  const [skills, setSkills] = useState(data.skills)
  const [editingCategory, setEditingCategory] = useState<any>(null)
  const [isAddingNew, setIsAddingNew] = useState(false)

  const emptyCategory = {
    category: "",
    technologies: [],
  }

  const handleSave = () => {
    const updatedData = { ...data, skills }
    onUpdate(updatedData)
    alert("Skills updated successfully!")
  }

  const handleAddCategory = () => {
    setEditingCategory({ ...emptyCategory })
    setIsAddingNew(true)
  }

  const handleEditCategory = (category: any) => {
    setEditingCategory({ ...category })
    setIsAddingNew(false)
  }

  const handleSaveCategory = () => {
    if (isAddingNew) {
      setSkills([...skills, editingCategory])
    } else {
      setSkills(skills.map((s: any) => (s.category === editingCategory.category ? editingCategory : s)))
    }
    setEditingCategory(null)
    setIsAddingNew(false)
  }

  const handleDeleteCategory = (categoryName: string) => {
    if (confirm("Are you sure you want to delete this skill category?")) {
      setSkills(skills.filter((s: any) => s.category !== categoryName))
    }
  }

  const handleTechnologyAdd = (tech: string) => {
    if (tech.trim() && !editingCategory.technologies.includes(tech.trim())) {
      setEditingCategory({
        ...editingCategory,
        technologies: [...editingCategory.technologies, tech.trim()],
      })
    }
  }

  const handleTechnologyRemove = (tech: string) => {
    setEditingCategory({
      ...editingCategory,
      technologies: editingCategory.technologies.filter((t: string) => t !== tech),
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-bold">Manage Skills</h3>
        <div className="flex gap-2">
          <Button onClick={handleAddCategory}>
            <Plus className="mr-2 h-4 w-4" />
            Add Category
          </Button>
          <Button onClick={handleSave} variant="outline">
            <Save className="mr-2 h-4 w-4" />
            Save All Changes
          </Button>
        </div>
      </div>

      {/* Category Editor Modal */}
      {editingCategory && (
        <Card className="border-2 border-primary">
          <CardHeader>
            <CardTitle>{isAddingNew ? "Add New Skill Category" : "Edit Skill Category"}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="category">Category Name</Label>
              <Input
                id="category"
                value={editingCategory.category}
                onChange={(e) => setEditingCategory({ ...editingCategory, category: e.target.value })}
                placeholder="e.g., Frontend, Backend, Tools"
                disabled={!isAddingNew}
              />
            </div>

            <div className="space-y-2">
              <Label>Technologies</Label>
              <div className="flex flex-wrap gap-2 mb-2">
                {editingCategory.technologies.map((tech: string) => (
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
              <p className="text-sm text-muted-foreground">Click on a technology badge to remove it</p>
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setEditingCategory(null)}>
                Cancel
              </Button>
              <Button onClick={handleSaveCategory}>{isAddingNew ? "Add Category" : "Save Changes"}</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Skills Categories List */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((skillCategory: any) => (
          <Card key={skillCategory.category} className="group">
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg">{skillCategory.category}</CardTitle>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button size="sm" variant="ghost" onClick={() => handleEditCategory(skillCategory)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => handleDeleteCategory(skillCategory.category)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skillCategory.technologies.map((tech: string) => (
                  <Badge key={tech} variant="outline" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-3">{skillCategory.technologies.length} technologies</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
