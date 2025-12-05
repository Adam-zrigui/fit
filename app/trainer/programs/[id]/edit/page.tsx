'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import { Plus, Save } from 'lucide-react'

export default function EditProgramPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [program, setProgram] = useState<any>(null)

  useEffect(() => {
    fetchProgram()
  }, [params.id])

  const fetchProgram = async () => {
    try {
      const res = await fetch(`/api/programs/${params.id}`)
      const data = await res.json()
      setProgram(data)
    } catch (error) {
      console.error('Failed to fetch program')
    } finally {
      setLoading(false)
    }
  }

  const handlePublish = async () => {
    setSaving(true)
    try {
      await fetch(`/api/programs/${params.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ published: true })
      })
      router.push('/trainer')
    } catch (error) {
      alert('Failed to publish program')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center">Loading...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{program?.title}</h1>
            <p className="text-gray-600 mt-2">Edit program details and add workouts</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => router.push('/trainer')}
              className="btn-secondary"
            >
              Cancel
            </button>
            {!program?.published && (
              <button 
                onClick={handlePublish}
                disabled={saving}
                className="btn-primary flex items-center gap-2"
              >
                <Save className="h-5 w-5" />
                {saving ? 'Publishing...' : 'Publish Program'}
              </button>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="card">
              <h2 className="text-xl font-bold mb-4">Program Information</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                  <input type="text" className="input" value={program?.title} disabled />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea className="input" rows={3} value={program?.description} disabled />
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Price</label>
                    <input type="text" className="input" value={`${program?.price}`} disabled />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <input type="text" className="input" value={`${program?.duration} weeks`} disabled />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Level</label>
                    <input type="text" className="input" value={program?.level} disabled />
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Workouts</h2>
                <button className="btn-primary text-sm flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Add Workout
                </button>
              </div>
              <p className="text-gray-600 text-center py-8">
                No workouts added yet. Click "Add Workout" to get started.
              </p>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="card sticky top-8">
              <h3 className="font-bold mb-4">Publishing Checklist</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-xs">✓</span>
                  </div>
                  <span className="text-sm">Basic information added</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center">
                    <span className="text-gray-400 text-xs">○</span>
                  </div>
                  <span className="text-sm text-gray-500">Add at least 1 workout</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center">
                    <span className="text-gray-400 text-xs">○</span>
                  </div>
                  <span className="text-sm text-gray-500">Add exercises to workouts</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
