import React from 'react'
import { Link, NavLink } from 'react-router-dom'

function NavItem({ to, children }) {
  return (
    <NavLink to={to} className={({ isActive }) => isActive ? 'text-violet-600 font-semibold' : 'text-gray-700 hover:text-violet-600'}>
      {children}
    </NavLink>
  )
}

export default function Navbar() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="bg-gradient-to-r from-cyan-500 to-violet-600 text-white p-2 rounded-md">R</div>
          <div className="text-lg font-semibold">robocode.<span className="text-violet-600">AI</span></div>
        </Link>

        <nav className="hidden md:flex gap-6">
          <NavItem to="/">Home</NavItem>
          <NavItem to="/courses">Courses</NavItem>
          <NavItem to="/projects">Projects</NavItem>
          <NavItem to="/about">About</NavItem>
          <NavItem to="/contact">Contact</NavItem>
        </nav>

        <div className="md:hidden"> <Link to="/contact" className="text-sm bg-violet-600 text-white px-3 py-2 rounded">Enroll</Link></div>
      </div>
    </header>
  )
}
