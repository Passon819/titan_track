import { NextResponse } from "next/server"
import { auth } from "@/app/api/auth/[...nextauth]/route"
import { prisma } from "@/lib/prisma"

export async function POST(request: Request) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { notes, exercises } = body

    if (!exercises || !Array.isArray(exercises) || exercises.length === 0) {
      return NextResponse.json(
        { error: "Exercises are required" },
        { status: 400 }
      )
    }

    const workout = await prisma.workout.create({
      data: {
        userId: session.user.id,
        notes,
        exercises: {
          create: exercises.map((ex: any) => ({
            name: ex.name,
            sets: ex.sets,
            reps: ex.reps,
            weight: ex.weight,
            order: ex.order || 0
          }))
        }
      },
      include: {
        exercises: true
      }
    })

    return NextResponse.json({
      message: "Workout created successfully",
      workout
    })
  } catch (error) {
    console.error("Workout creation error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}