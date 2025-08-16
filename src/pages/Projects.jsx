import React from 'react'
import projects from '../content/projects.json'

export default function Projects() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold">Projects</h1>
      <p className="mt-2 text-gray-600">Portfolio projects students will build.</p>

      <div className="mt-6 grid md:grid-cols-3 gap-6">
        {projects.map(p => (
          <div key={p.id} className="bg-white p-6 rounded-2xl shadow">
            <div className="text-sm text-gray-500">{p.tag}</div>
            <h4 className="font-semibold mt-2">{p.title}</h4>
            <p className="text-sm text-gray-600 mt-2">{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}