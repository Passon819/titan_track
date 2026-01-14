"use client"

import { useState } from "react"
import { auth } from "@/app/api/auth/[...nextauth]/route"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Trash2, Dumbbell } from "lucide-react"

interface ExerciseForm {
  name: string
  sets: number
  reps: number
  weight: number
}

export default function NewWorkoutPage() {
  const router = useRouter()
  const [notes, setNotes] = useState("")
  const [exercises, setExercises] = useState<ExerciseForm[]>([
    { name: "", sets: 3, reps: 10, weight: 0 }
  ])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const addExercise = () => {
    setExercises([...exercises, { name: "", sets: 3, reps: 10, weight: 0 }])
  }

  const removeExercise = (index: number) => {
    setExercises(exercises.filter((_, i) => i !== index))
  }

  const updateExercise = (index: number, field: keyof ExerciseForm, value: any) => {
    const updated = [...exercises]
    updated[index] = { ...updated[index], [field]: value }
    setExercises(updated)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const validExercises = exercises.filter(ex => ex.name.trim())

    if (validExercises.length === 0) {
      setError("Please add at least one exercise")
      setLoading(false)
      return
    }

    try {
      const response = await fetch("/api/workouts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          notes,
          exercises: validExercises.map((ex, i) => ({ ...ex, order: i }))
        })
      })

      if (!response.ok) {
        const data = await response.json()
        setError(data.error || "Failed to create workout")
      } else {
        router.push("/workouts")
      }
    } catch (error) {
      setError("An error occurred")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <Dumbbell className="h-8 w-8 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">Workout Tracker</h1>
            </div>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">New Workout</h2>
          <p className="mt-1 text-sm text-gray-600">Log your exercises for today</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Workout Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="notes">Notes (optional)</Label>
                <textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="flex min-h-[80px] w-full rounded-md border border-gray-300 px-3 py-2 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="Any notes about this workout?"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-gray-900">Exercises</h3>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addExercise}
                    className="gap-2"
                  >
                    <Plus className="h-4 w-4" />
                    Add Exercise
                  </Button>
                </div>

                {exercises.map((exercise, index) => (
                  <Card key={index} className="p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <h4 className="font-medium text-gray-900">Exercise {index + 1}</h4>
                      {exercises.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeExercise(index)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="space-y-2">
                        <Label htmlFor={`name-${index}`}>Exercise Name</Label>
                        <Input
                          id={`name-${index}`}
                          type="text"
                          value={exercise.name}
                          onChange={(e) => updateExercise(index, "name", e.target.value)}
                          placeholder="e.g. Bench Press"
                          required
                        />
                      </div>

                      <div className="grid gap-4 sm:grid-cols-3 sm:col-span-2">
                        <div className="space-y-2">
                          <Label htmlFor={`sets-${index}`}>Sets</Label>
                          <Input
                            id={`sets-${index}`}
                            type="number"
                            min="1"
                            value={exercise.sets}
                            onChange={(e) => updateExercise(index, "sets", parseInt(e.target.value))}
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor={`reps-${index}`}>Reps</Label>
                          <Input
                            id={`reps-${index}`}
                            type="number"
                            min="1"
                            value={exercise.reps}
                            onChange={(e) => updateExercise(index, "reps", parseInt(e.target.value))}
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor={`weight-${index}`}>Weight (kg)</Label>
                          <Input
                            id={`weight-${index}`}
                            type="number"
                            min="0"
                            step="0.5"
                            value={exercise.weight}
                            onChange={(e) => updateExercise(index, "weight", parseFloat(e.target.value))}
                            required
                          />
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              <div className="flex gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1" disabled={loading}>
                  {loading ? "Saving..." : "Save Workout"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}