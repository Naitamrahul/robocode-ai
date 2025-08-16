import React from 'react'
import courses from '../content/courses.json'

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <section className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl font-extrabold">robocode.<span className="text-violet-600">AI</span> — Learn by building</h1>
          <p className="mt-4 text-gray-700">Hands-on coding & AI courses for school and college students. Projects, internships and placement support.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow">
          <h3 className="font-semibold">Featured Courses</h3>
          <ul className="mt-3 text-sm text-gray-600 space-y-2">
            {courses.slice(0, 3).map(c => (
              <li key={c.id}>• {c.title} — {c.level}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">Why choose us</h2>
        <div className="mt-4 grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow">Project-first</div>
          <div className="bg-white p-6 rounded-2xl shadow">Small batches</div>
          <div className="bg-white p-6 rounded-2xl shadow">Placement help</div>
        </div>
      </section>
    </div>
  )
}