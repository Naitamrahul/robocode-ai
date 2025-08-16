import React, { useState } from 'react'
import courses from '../content/courses.json'

// NOTE: This is a stub admin UI. Replace with real CMS auth and API.
export default function Admin() {
  const [items, setItems] = useState(courses)
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-2xl font-bold">Admin (CMS Stub)</h1>
      <p className="mt-2 text-gray-600">This is a placeholder admin UI. Connect it to a headless CMS (Sanity/Strapi/Directus) or implement file-based editing for markdown/json in Git-backed CMS.</p>

      <div className="mt-6">
        <h3 className="font-semibold">Courses (local JSON)</h3>
        <ul className="mt-3 text-sm text-gray-700">
          {items.map(i => <li key={i.id}>• {i.title} ({i.level})</li>)}
        </ul>
      </div>
    </div>
  )
}
