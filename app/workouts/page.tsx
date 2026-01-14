import { auth } from "@/app/api/auth/[...nextauth]/route"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Plus, Dumbbell } from "lucide-react"

export default async function WorkoutsPage() {
  const session = await auth()

  if (!session?.user) {
    redirect("/auth/signin")
  }

  const workouts = await prisma.workout.findMany({
    where: {
      userId: session.user.id
    },
    include: {
      exercises: {
        orderBy: {
          order: "asc"
        }
      }
    },
    orderBy: {
      date: "desc"
    }
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <Dumbbell className="h-8 w-8 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">Workout Tracker</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">{session.user.name}</span>
              <form action="/api/auth/signout" method="POST">
                <Button variant="outline" size="sm" type="submit">
                  Sign Out
                </Button>
              </form>
            </div>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Your Workouts</h2>
            <p className="mt-1 text-sm text-gray-600">
              Track your exercises and progress
            </p>
          </div>
          <Link href="/workouts/new">
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              New Workout
            </Button>
          </Link>
        </div>

        {workouts.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16">
              <Dumbbell className="mb-4 h-16 w-16 text-gray-300" />
              <h3 className="mb-2 text-lg font-medium text-gray-900">No workouts yet</h3>
              <p className="mb-6 text-center text-sm text-gray-600">
                Start tracking your fitness journey by logging your first workout
              </p>
              <Link href="/workouts/new">
                <Button>Create Your First Workout</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {workouts.map((workout: any) => (
              <Card key={workout.id} className="transition-shadow hover:shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>
                      {new Date(workout.date).toLocaleDateString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric"
                      })}
                    </span>
                    <span className="text-sm font-normal text-gray-500">
                      {workout.exercises.length} exercises
                    </span>
                  </CardTitle>
                  {workout.notes && (
                    <CardDescription>{workout.notes}</CardDescription>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {workout.exercises.map((exercise: any) => (
                      <div
                        key={exercise.id}
                        className="flex items-center justify-between rounded-lg border p-3 text-sm"
                      >
                        <div>
                          <p className="font-medium text-gray-900">{exercise.name}</p>
                          <p className="text-xs text-gray-500">
                            {exercise.sets} sets × {exercise.reps} reps
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-blue-600">{exercise.weight} kg</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}