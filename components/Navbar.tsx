'use client'

import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { Dumbbell, LogOut, User, LayoutDashboard } from 'lucide-react'

export default function Navbar() {
  const { data: session } = useSession()

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center space-x-2">
            <Dumbbell className="h-8 w-8 text-primary-600" />
            <span className="text-xl font-bold">Fitness Academy</span>
          </Link>

          <div className="flex items-center space-x-6">
            {session ? (
              <>
                <Link href="/dashboard" className="flex items-center space-x-1 text-gray-700 hover:text-primary-600">
                  <LayoutDashboard className="h-5 w-5" />
                  <span>Dashboard</span>
                </Link>
                <Link href="/programs" className="text-gray-700 hover:text-primary-600">
                  Programs
                </Link>
                {session.user.role === 'TRAINER' && (
                  <Link href="/trainer" className="text-gray-700 hover:text-primary-600">
                    My Programs
                  </Link>
                )}
                {session.user.role === 'ADMIN' && (
                  <Link href="/admin" className="text-gray-700 hover:text-primary-600">
                    Admin
                  </Link>
                )}
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <User className="h-5 w-5 text-gray-500" />
                    <span className="text-sm text-gray-700">{session.user.name}</span>
                  </div>
                  <button
                    onClick={() => signOut({ callbackUrl: '/' })}
                    className="flex items-center space-x-1 text-gray-700 hover:text-red-600"
                  >
                    <LogOut className="h-5 w-5" />
                    <span>Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link href="/programs" className="text-gray-700 hover:text-primary-600">
                  Programs
                </Link>
                <Link href="/auth/signin" className="text-gray-700 hover:text-primary-600">
                  Sign In
                </Link>
                <Link href="/auth/signup" className="btn-primary">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
