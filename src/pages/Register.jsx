import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { registerUser, clearError } from '../features/auth/authSlice'
import { useNavigate, Link } from 'react-router-dom'

const Register = () => {
	const [name, setName] = useState('')
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const dispatch = useDispatch()
	const navigate = useNavigate()

	const { accessToken, isLoading, isError, message } = useSelector((state) => state.auth)

	useEffect(() => {
		if (accessToken) navigate('/dashboard')
	}, [accessToken, navigate])

	useEffect(() => {
		return () => {
			dispatch(clearError())
		}
	}, [dispatch])

	const handleSubmit = (e) => {
		e.preventDefault()
		console.log("user--",name)
		console.log("email--",email)
		console.log("password:",password)
		dispatch(registerUser({ name, email, password }))
	}

	return (
		<div className="min-h-screen flex items-center justify-center bg-gray-50">
			<div className="w-full max-w-md bg-white p-6 rounded shadow">
				<h2 className="text-2xl mb-4">Register</h2>
				{isError && <div className="text-red-600 mb-2">{message}</div>}
				<form onSubmit={handleSubmit} className="space-y-4">
					<div>
						<label className="block text-sm">Name</label>
						<input
							value={name}
							onChange={(e) => setName(e.target.value)}
							type="text"
							required
							className="w-full border px-3 py-2 rounded mt-1"
						/>
					</div>
					<div>
						<label className="block text-sm">Email</label>
						<input
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							type="email"
							required
							className="w-full border px-3 py-2 rounded mt-1"
						/>
					</div>
					<div>
						<label className="block text-sm">Password</label>
						<input
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							type="password"
							required
							className="w-full border px-3 py-2 rounded mt-1"
						/>
					</div>
					<div>
						<button
							disabled={isLoading}
							type="submit"
							className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
						>
							{isLoading ? 'Creating…' : 'Register'}
						</button>
					</div>
				</form>
				<p className="mt-4 text-sm">
					Already have an account? <Link to="/login" className="text-blue-600">Login</Link>
				</p>
			</div>
		</div>
	)
}

export default Register
