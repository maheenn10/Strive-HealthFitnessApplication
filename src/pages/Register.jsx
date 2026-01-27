const [loading, setLoading] = useState(false)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

function Register(){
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

export default Register