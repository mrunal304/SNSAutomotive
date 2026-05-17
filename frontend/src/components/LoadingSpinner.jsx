import React from 'react'

export default function LoadingSpinner({ size = 'md', fullPage = false }) {
  const sizeClass = { sm: 'w-4 h-4', md: 'w-7 h-7', lg: 'w-10 h-10' }[size]

  if (fullPage) {
    return (
      <div className="flex items-center justify-center min-h-[300px]">
        <div className={`${sizeClass} border-2 border-gray-200 border-t-primary-600 rounded-full animate-spin`} />
      </div>
    )
  }

  return (
    <div className={`${sizeClass} border-2 border-gray-200 border-t-primary-600 rounded-full animate-spin`} />
  )
}
