import React from 'react'

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 flex h-screen items-center justify-center bg-black">
      <span className="text-white">Loading....</span>
    </div>
  )
}

export default LoadingScreen