import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../features/auth/authSlice'


const Navbar = () => {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)

  const handleLogout = () => {
    dispatch(logout())
  }

  const initials = (() => {
    const name = user?.name || user?.email || ''
    if (!name) return 'U'
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase()
  })()

  

  return (
    <header className="bg-white shadow px-4 py-3 flex items-center justify-between">
      <div className="text-lg font-semibold">My App</div>

      <div className="flex items-center gap-3">
        {/* user icon with initials */}
        <div
          title={user?.name || user?.email || 'User'}
          className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-medium"
        >
          {initials}
        </div>

        <button
          onClick={handleLogout}
          className="text-sm bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </header>
  )
}

export default Navbar
