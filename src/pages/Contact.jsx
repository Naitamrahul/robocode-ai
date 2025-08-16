import React from 'react'

export default function Contact() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-2xl font-bold">Contact</h1>
      <p className="mt-2 text-gray-600">Book demo, enquire about batches or corporate training.</p>
      <form className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <input placeholder="Name" className="border p-3 rounded" />
        <input placeholder="Email" className="border p-3 rounded" />
        <input placeholder="Phone" className="border p-3 rounded" />
        <select className="border p-3 rounded">
          <option>Foundations</option>
          <option>Robotics</option>
          <option>Full-Stack Web</option>
        </select>
        <textarea className="md:col-span-2 border p-3 rounded" rows={4} placeholder="Message" />
        <button className="md:col-span-2 bg-violet-600 text-white px-4 py-2 rounded">Send</button>
      </form>
    </div>
  )
}