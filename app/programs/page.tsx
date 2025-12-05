import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import Navbar from '@/components/Navbar'
import { Clock, BarChart3, Users } from 'lucide-react'
import Link from 'next/link'

export default async function ProgramsPage() {
  const session = await getServerSession(authOptions)
  
  const programs = await prisma.program.findMany({
    where: { published: true },
    include: {
      trainer: true,
      _count: {
        select: { enrollments: true }
      }
    },
    orderBy: { createdAt: 'desc' }
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Fitness Programs</h1>
          <p className="text-gray-600 mt-2">Choose a program that matches your fitness goals</p>
        </div>

        <div className="flex gap-4 mb-8">
          <select className="input max-w-xs">
            <option>All Levels</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
          <select className="input max-w-xs">
            <option>All Durations</option>
            <option>4 weeks</option>
            <option>8 weeks</option>
            <option>12 weeks</option>
          </select>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program) => (
            <div key={program.id} className="card hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-white text-6xl">💪</span>
              </div>
              
              <div className="mb-3">
                <span className={`badge ${
                  program.level === 'Beginner' ? 'badge-success' :
                  program.level === 'Intermediate' ? 'badge-warning' :
                  'badge-info'
                }`}>
                  {program.level}
                </span>
              </div>

              <h3 className="text-xl font-bold mb-2">{program.title}</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{program.description}</p>

              <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{program.duration} weeks</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>{program._count.enrollments} enrolled</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t">
                <div>
                  <p className="text-sm text-gray-600">by {program.trainer.name}</p>
                  <p className="text-2xl font-bold text-gray-900">${program.price}</p>
                </div>
                <Link 
                  href={`/programs/${program.id}`}
                  className="btn-primary"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
