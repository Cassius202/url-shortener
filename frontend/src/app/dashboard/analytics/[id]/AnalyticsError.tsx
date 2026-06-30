'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/stores/useAuthStore'
import { RefreshCcw, LayoutDashboard, LogIn, ArrowLeft, Home } from 'lucide-react'

interface AnalyticsErrorProps {
  error: string
  statusCode: number
  callback?: () => void
}

const AnalyticsError = ({ error, statusCode, callback }: AnalyticsErrorProps) => {
  const { user } = useAuthStore()
  const router = useRouter()

  const goTo = (href: string) => {
    router.push(href)
  }

  const goBack = () => {
    router.back()
  }

  const handleRefresh = () => {
    if (callback) {
      callback()
    } else {
      window.location.reload()
    }
  }

  return (
    <div className="bg-white dark:bg-zinc-950 h-svh w-full flex flex-col items-center justify-center p-6 select-none animate-in fade-in duration-200">
      <div className="max-w-md w-full space-y-6 text-center">
        
        {/* Minimalist Visual Anchor */}
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50">
          <RefreshCcw className="h-5 w-5 stroke-[1.5] text-zinc-500 dark:text-zinc-400" />
        </div>

        {/* Typography */}
        <div className="space-y-1.5">
          <h1 className="text-lg font-medium tracking-tight text-zinc-900 dark:text-zinc-50">
            Analytics Error
          </h1>
          <p className="text-[10px] font-mono tracking-widest text-zinc-400 dark:text-zinc-500 uppercase">
            Code {statusCode}
          </p>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xs mx-auto leading-relaxed">
            {error || "Something went wrong while retrieving the tracking metrics."}
          </p>
        </div>

        {/* Action Controls Container */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 pt-2">
          
          {/* Conditional Auth Button */}
          {user ? (
            <button 
              onClick={() => goTo('/dashboard/urls')}
              className="h-9 w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-zinc-900 px-4 text-sm font-medium text-zinc-50 transition-colors hover:bg-zinc-800 focus-visible:outline-none dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              <LayoutDashboard className="h-4 w-4 stroke-[1.75]" />
              Dashboard
            </button>
          ) : (
            <button 
              onClick={() => goTo('/auth/login')}
              className="h-9 w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-zinc-900 px-4 text-sm font-medium text-zinc-50 transition-colors hover:bg-zinc-800 focus-visible:outline-none dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              <LogIn className="h-4 w-4 stroke-[1.75]" />
              Login
            </button>
          )}

          {/* Go Back Home */}
          <button 
            onClick={() => goTo('/')}
            className="h-9 w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md border border-zinc-200 bg-white px-4 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 focus-visible:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
          >
            <Home className="h-3.5 w-3.5 stroke-[1.75] text-zinc-500" />
            Home
          </button>

          {/* Refresh Control */}
          <button 
            onClick={handleRefresh}
            className="h-9 w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md border border-zinc-200 bg-white px-4 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 focus-visible:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
          >
            <RefreshCcw className="h-3.5 w-3.5 stroke-[1.75] text-zinc-500" />
            Refresh
          </button>
        </div>

        {/* Secondary Navigation (Breadcrumb style) */}
        <div className="pt-2">
          <button 
            onClick={goBack}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-600 dark:text-zinc-500 dark:hover:text-zinc-300 transition-colors"
          >
            <ArrowLeft className="h-3 w-3" />
            Return to previous view
          </button>
        </div>

      </div>
    </div>
  )
}

export default AnalyticsError
