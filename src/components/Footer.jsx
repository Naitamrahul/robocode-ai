import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-white border-t">
      <div className="max-w-6xl mx-auto px-6 py-6 text-sm text-gray-600 flex justify-between">
        <div>© {new Date().getFullYear()} robocode.AI</div>
        <div>Built for learners · Privacy · Terms</div>
      </div>
    </footer>
  )
}
