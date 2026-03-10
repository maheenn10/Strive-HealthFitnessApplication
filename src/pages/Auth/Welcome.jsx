import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserAuth } from "./AuthContext"; // Ensure this path is correct
import "./Welcome.css";

function Introduction() {
    const navigate = useNavigate();
    const { signInUser, signUpNewUser } = UserAuth();

    const [isLogin, setIsLogin] = useState(true);

    // Login state
    const [loginForm, setLoginForm] = useState({ email: "", password: "" });
    const [loginLoading, setLoginLoading] = useState(false);
    const [loginError, setLoginError] = useState("");
    const [loginSuccess, setLoginSuccess] = useState("");

    // Register state
    const [registerForm, setRegisterForm] = useState({ email: "", password: "" });
    const [registerLoading, setRegisterLoading] = useState(false);
    const [registerError, setRegisterError] = useState("");
    const [registerSuccess, setRegisterSuccess] = useState("");

    const handleLoginChange = (e) => {
        setLoginForm({ ...loginForm, [e.target.name]: e.target.value });
    };

    const handleRegisterChange = (e) => {
        setRegisterForm({ ...registerForm, [e.target.name]: e.target.value });
    };

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        setLoginLoading(true);
        setLoginError("");
        setLoginSuccess("");

        const result = await signInUser(loginForm.email, loginForm.password);

        setLoginLoading(false);

        if (!result.success) {
            setLoginError(result.error);
        } else {
            setLoginSuccess("Sign in successful.");
            setLoginForm({ email: "", password: "" });
            navigate("/dashboard");
        }
    };

    const handleRegisterSubmit = async (e) => {
        e.preventDefault();
        setRegisterLoading(true);
        setRegisterError("");
        setRegisterSuccess("");

        const result = await signUpNewUser(registerForm.email, registerForm.password);

        setRegisterLoading(false);

        if (!result.success) {
            setRegisterError(result.error.message);
        } else {
            setRegisterSuccess("Account created! Check your email to confirm your account.");
            setRegisterForm({ email: "", password: "" });
            // No navigation here: we want them to stay and see the success message
        }
    };

    return (
        <div className="body">
            <div className={`container ${!isLogin ? "active" : ""}`}>
                {/* Login Section */}
                <div className="form-box login">
                    <div className="login">
                        <h1>Login</h1>
                        <form onSubmit={handleLoginSubmit}>
                            <div className="input-box">
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    value={loginForm.email}
                                    onChange={handleLoginChange}
                                    required
                                />
                            </div>
                            <div className="input-box">
                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Password"
                                    value={loginForm.password}
                                    onChange={handleLoginChange}
                                    required
                                />
                            </div>
                            <div className="forgot-password">
                                <a href="#">Forgot Password? &gt; </a>
                            </div>
                            <button className="submit-button" type="submit" disabled={loginLoading}>
                                {loginLoading ? "Logging in..." : "Log In"}
                            </button>

                            {loginError && <p className="error-msg" style={{ color: 'red', fontSize: '0.8rem', marginTop: '10px' }}>{loginError}</p>}
                            {loginSuccess && <p className="success-msg" style={{ color: 'green', fontSize: '0.8rem', marginTop: '10px' }}>{loginSuccess}</p>}

                            <p>or log in with social platforms</p>
                            <div className="social-icons">
                                <a href="#"><i className="fa-brands fa-apple"></i></a>
                                <a href="#"><i className="fa-brands fa-google"></i></a>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Register Section */}
                <div className="form-box register">
                    <div className="register">
                        <h1>Register</h1>
                        <form onSubmit={handleRegisterSubmit}>
                            <div className="input-box">
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    value={registerForm.email}
                                    onChange={handleRegisterChange}
                                    required
                                />
                            </div>
                            <div className="input-box">
                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Password"
                                    value={registerForm.password}
                                    onChange={handleRegisterChange}
                                    required
                                />
                            </div>
                            <button className="submit-button" type="submit" disabled={registerLoading}>
                                {registerLoading ? "Signing Up..." : "Sign Up"}
                            </button>

                            {registerError && <p className="error-msg" style={{ color: 'red', fontSize: '0.8rem', marginTop: '10px' }}>{registerError}</p>}
                            {registerSuccess && <p className="success-msg" style={{ color: 'green', fontSize: '0.8rem', marginTop: '10px' }}>{registerSuccess}</p>}

                            <p>or sign up with social platforms</p>
                            <div className="social-icons">
                                <a href="#"><i className="fa-brands fa-apple"></i></a>
                                <a href="#"><i className="fa-brands fa-google"></i></a>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Toggle Panels */}
                <div className="toggle-box">
                    <div className="toggle-panel toggle-left">
                        <h1>Hello, welcome!</h1>
                        <p>Don't have an account?</p>
                        <button className="btn register-btn" onClick={() => setIsLogin(false)}>Register</button>
                    </div>
                    <div className="toggle-panel toggle-right">
                        <h1>Welcome Back!</h1>
                        <p>Already have an account?</p>
                        <button className="btn login-btn" onClick={() => setIsLogin(true)}>Login</button>
                    </div>
                </div>
            </div>
        </div>

    );
}

export default Introduction;