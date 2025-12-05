import Link from 'next/link'
import { Clock, Users, BarChart3 } from 'lucide-react'

interface ProgramCardProps {
  program: {
    id: string
    title: string
    description: string
    price: number
    duration: number
    level: string
    trainer: {
      name: string | null
    }
    _count?: {
      enrollments: number
    }
  }
}

export default function ProgramCard({ program }: ProgramCardProps) {
  return (
    <div className="card hover:shadow-lg transition-shadow">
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
        {program._count && (
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{program._count.enrollments} enrolled</span>
          </div>
        )}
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
  )
}
