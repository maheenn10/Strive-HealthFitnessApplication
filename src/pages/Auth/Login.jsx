import { useState } from "react"
import { supabase } from "../../services/supabaseClient"
import Button from "../../components/ui/Button"
import "./Auth.css"

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: form.password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
    } else {
      setSuccess(
        "Sign in successful."
      );
      setForm({ email: "", password: "" });
    }
  };

  return (
    <div className="container">
      <div className="card">            
        <h1 className="title">Sign in to your account</h1>
        <form className="form" onSubmit={handleSubmit}>
          <input className="input"
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input className="input"
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button className="submit-button" type="submit" disabled={loading}>
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        {error && <p>{error}</p>}
        {success && <p>{success}</p>}
        <div>
          <p>
          Don't have an account? <Button link="/register">Register now</Button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login