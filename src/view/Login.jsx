import { useState } from 'react'
import { login } from '../controller/authController'

export default function Auth() {
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const user=await login(email, password)
      alert('Welcome ${user.email}!')
    } catch (err) {
      alert(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleLogin}>
      <input
        type="email"
        placeholder="Your email"
        value={email}
        required
        onChange={e => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Your password"
        value={password}
        required
        onChange={e => setPassword(e.target.value)}
      />
      <button disabled={loading}>
        {loading ? 'Loading...' : 'Verify'}
      </button>
    </form>
  )
}