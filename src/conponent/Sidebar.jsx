import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  return (
    <aside className="w-64 bg-white border-r">
      <div className="p-4 font-bold text-xl">Logo</div>
      <nav className="px-2">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `block px-3 py-2 rounded hover:bg-gray-100 ${isActive ? 'bg-gray-200' : ''}`
          }
        >
          Dashboard
        </NavLink>
      </nav>
    </aside>
  )
}

export default Sidebar
