import { useState } from "react"
import { signup } from "../controller/authController"

export default function Register() {
    const [loading, setLoading] = useState(false)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleSignup = async (e) => {
        e.preventDefault()
        setLoading(true)

        try{
            const user=await signup(email,password)
        } catch (err) {
            alert(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSignup}>
            <input
            type="email"
            placeholder="Your email"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
            />
            <input
            type="password"
            placeholder="Your password"
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
            />
            <button disabled={loading}>
            {loading ? 'Loading...' : 'Verify'}
            </button>
        </form>
    )
}