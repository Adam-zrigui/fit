import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { notFound, redirect } from 'next/navigation'
import Navbar from '@/components/Navbar'
import { Clock, BarChart3, Award, CheckCircle } from 'lucide-react'
import EnrollButton from './EnrollButton'

export default async function ProgramDetailPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions)
  
  const program = await prisma.program.findUnique({
    where: { id: params.id },
    include: {
      trainer: true,
      workouts: {
        orderBy: [{ week: 'asc' }, { day: 'asc' }],
        include: {
          exercises: {
            orderBy: { order: 'asc' }
          }
        }
      },
      enrollments: session ? {
        where: { userId: session.user.id }
      } : false
    }
  })

  if (!program) {
    notFound()
  }

  const isEnrolled = session && program.enrollments && program.enrollments.length > 0

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="card mb-6">
              <div className="h-64 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg mb-6 flex items-center justify-center">
                <span className="text-white text-8xl">💪</span>
              </div>

              <span className={`badge ${
                program.level === 'Beginner' ? 'badge-success' :
                program.level === 'Intermediate' ? 'badge-warning' :
                'badge-info'
              } mb-4`}>
                {program.level}
              </span>

              <h1 className="text-3xl font-bold mb-4">{program.title}</h1>
              <p className="text-gray-600 mb-6">{program.description}</p>

              <div className="flex gap-6 mb-6">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-gray-500" />
                  <span>{program.duration} weeks</span>
                </div>
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-gray-500" />
                  <span>{program.workouts.length} workouts</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-gray-500" />
                  <span>Certificate included</span>
                </div>
              </div>

              <div className="border-t pt-6">
                <h2 className="text-xl font-bold mb-4">About the Trainer</h2>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                    <span className="text-2xl">👤</span>
                  </div>
                  <div>
                    <p className="font-semibold">{program.trainer.name}</p>
                    <p className="text-sm text-gray-600">Certified Fitness Trainer</p>
                  </div>
                </div>
              </div>
            </div>

            {isEnrolled && (
              <div className="card">
                <h2 className="text-xl font-bold mb-4">Program Schedule</h2>
                <div className="space-y-4">
                  {[...Array(program.duration)].map((_, week) => {
                    const weekWorkouts = program.workouts.filter(w => w.week === week + 1)
                    return (
                      <div key={week} className="border border-gray-200 rounded-lg p-4">
                        <h3 className="font-semibold mb-3">Week {week + 1}</h3>
                        <div className="space-y-2">
                          {weekWorkouts.map((workout) => (
                            <div key={workout.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                              <div>
                                <p className="font-medium">Day {workout.day}: {workout.title}</p>
                                <p className="text-sm text-gray-600">{workout.exercises.length} exercises</p>
                              </div>
                              <CheckCircle className="h-5 w-5 text-gray-400" />
                            </div>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="card sticky top-8">
              <div className="text-center mb-6">
                <p className="text-3xl font-bold text-gray-900 mb-2">${program.price}</p>
                <p className="text-sm text-gray-600">One-time payment</p>
              </div>

              {session ? (
                isEnrolled ? (
                  <div className="text-center">
                    <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4">
                      ✓ You're enrolled in this program
                    </div>
                    <a href="/dashboard" className="btn-primary w-full block">
                      Go to Dashboard
                    </a>
                  </div>
                ) : (
                  <EnrollButton programId={program.id} price={program.price} />
                )
              ) : (
                <a href="/auth/signin" className="btn-primary w-full block text-center">
                  Sign in to Enroll
                </a>
              )}

              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Lifetime access to all materials</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Video demonstrations for every exercise</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Progress tracking & analytics</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Nutrition plan included</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>30-day money-back guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
