import { useState } from "react";
import { supabase } from "../services/supabaseClient"
import Button from "../components/ui/Button"

function Register() {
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

    const { data, error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
    } else {
      setSuccess(
        "Account created! Check your email to confirm your account."
      );
      setForm({ email: "", password: "" });
    }
  };

  return (
    <div>
      <h1>Create an account</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <Button type="submit" disabled={loading}>
          {loading ? "Signing Up..." : "Sign Up"}
        </Button>
      </form>

      {error && <p>{error}</p>}
      {success && <p>{success}</p>}

      <p>
        Already have an account? <Button link="/login">Sign In</Button>
      </p>
    </div>
  );
}


export default Register