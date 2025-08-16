import React from 'react'
import courses from '../content/courses.json'

export default function Courses() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold">Courses</h1>
      <p className="mt-2 text-gray-600">Structured tracks for school and college students.</p>

      <div className="mt-6 grid md:grid-cols-2 gap-6">
        {courses.map(c => (
          <div key={c.id} className="bg-white p-6 rounded-2xl shadow">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold">{c.title}</h3>
                <div className="text-sm text-gray-500">{c.level}</div>
              </div>
              <div className="text-violet-600 font-bold">{c.price}</div>
            </div>
            <ul className="mt-4 text-sm text-gray-600 space-y-2">
              {c.topics.map((t, i) => <li key={i}>• {t}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
