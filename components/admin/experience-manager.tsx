"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Save, Calendar, Building } from "lucide-react"

interface ExperienceManagerProps {
  data: any
  onUpdate: (data: any) => void
}

export function ExperienceManager({ data, onUpdate }: ExperienceManagerProps) {
  const [experience, setExperience] = useState(data.experience)
  const [editingExperience, setEditingExperience] = useState<any>(null)
  const [isAddingNew, setIsAddingNew] = useState(false)

  const emptyExperience = {
    company: "",
    position: "",
    duration: "",
    description: "",
  }

  const handleSave = () => {
    const updatedData = { ...data, experience }
    onUpdate(updatedData)
    alert("Experience updated successfully!")
  }

  const handleAddExperience = () => {
    setEditingExperience({ ...emptyExperience })
    setIsAddingNew(true)
  }

  const handleEditExperience = (exp: any, index: number) => {
    setEditingExperience({ ...exp, index })
    setIsAddingNew(false)
  }

  const handleSaveExperience = () => {
    if (isAddingNew) {
      setExperience([...experience, editingExperience])
    } else {
      setExperience(
        experience.map((exp: any, index: number) => (index === editingExperience.index ? editingExperience : exp)),
      )
    }
    setEditingExperience(null)
    setIsAddingNew(false)
  }

  const handleDeleteExperience = (index: number) => {
    if (confirm("Are you sure you want to delete this experience?")) {
      setExperience(experience.filter((_: any, i: number) => i !== index))
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-bold">Manage Experience</h3>
        <div className="flex gap-2">
          <Button onClick={handleAddExperience}>
            <Plus className="mr-2 h-4 w-4" />
            Add Experience
          </Button>
          <Button onClick={handleSave} variant="outline">
            <Save className="mr-2 h-4 w-4" />
            Save All Changes
          </Button>
        </div>
      </div>

      {/* Experience Editor Modal */}
      {editingExperience && (
        <Card className="border-2 border-primary">
          <CardHeader>
            <CardTitle>{isAddingNew ? "Add New Experience" : "Edit Experience"}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="company">Company</Label>
                <Input
                  id="company"
                  value={editingExperience.company}
                  onChange={(e) => setEditingExperience({ ...editingExperience, company: e.target.value })}
                  placeholder="Company name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="position">Position</Label>
                <Input
                  id="position"
                  value={editingExperience.position}
                  onChange={(e) => setEditingExperience({ ...editingExperience, position: e.target.value })}
                  placeholder="Job title"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration">Duration</Label>
              <Input
                id="duration"
                value={editingExperience.duration}
                onChange={(e) => setEditingExperience({ ...editingExperience, duration: e.target.value })}
                placeholder="e.g., 2020 - 2022, Jan 2020 - Present"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={editingExperience.description}
                onChange={(e) => setEditingExperience({ ...editingExperience, description: e.target.value })}
                placeholder="Describe your role and achievements..."
                rows={4}
              />
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setEditingExperience(null)}>
                Cancel
              </Button>
              <Button onClick={handleSaveExperience}>{isAddingNew ? "Add Experience" : "Save Changes"}</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Experience List */}
      <div className="space-y-4">
        {experience.map((exp: any, index: number) => (
          <Card key={index} className="group">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Building className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{exp.position}</CardTitle>
                    <p className="text-primary font-semibold">{exp.company}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <Badge variant="secondary">{exp.duration}</Badge>
                    </div>
                  </div>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button size="sm" variant="ghost" onClick={() => handleEditExperience(exp, index)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => handleDeleteExperience(index)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
            </CardContent>
          </Card>
        ))}

        {experience.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <Building className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No Experience Added</h3>
              <p className="text-muted-foreground mb-4">Add your work experience to showcase your career journey.</p>
              <Button onClick={handleAddExperience}>
                <Plus className="mr-2 h-4 w-4" />
                Add Your First Experience
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
