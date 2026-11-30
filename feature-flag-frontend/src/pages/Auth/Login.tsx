
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { apiRequest } from "@/api/api";
import "./Auth.css";

function Login() {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        const email = formData.get("email") as string;
        const password = formData.get("password") as string;

        setIsLoading(true);
        setMessage("");

        try {
            const data = await apiRequest(
                "/api/auth/login",
                "POST",
                { email, password }
            ) as { token?: string };

            if (data.token) {
                localStorage.setItem("token", data.token);
            }

            navigate("/dashboard", { replace: true });
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Login failed."
            );
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="app">
            <main className="main auth-main">
                <div className="auth-card">
                    <div className="logo auth-logo">
                        <div className="logo-icon">F</div>
                        <span>Flagify</span>
                    </div>

                    <div className="auth-heading">
                        <h1>Welcome back</h1>
                        <p>Sign in to your account to continue.</p>
                    </div>

                    <form
                        className="auth-form"
                        onSubmit={handleSubmit}
                    >
                        <div className="form-group">
                            <label htmlFor="email">Email address</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="you@example.com"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <div className="password-label">
                                <label htmlFor="password">Password</label>
                                <a href="#">Forgot password?</a>
                            </div>

                            <div className="password-input">
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        <button
                            className="auth-submit"
                            type="submit"
                            disabled={isLoading}
                        >
                            {isLoading ? "Signing in..." : "Sign in"}
                        </button>
                    </form>

                    {message && (
                        <p className="auth-message">{message}</p>
                    )}

                    <p className="auth-footer">
                        Don't have an account?{" "}
                        <Link to="/register">Create account</Link>
                    </p>
                </div>

                <p className="auth-copyright">
                    © 2026 Flagify. All rights reserved.
                </p>
            </main>
        </div>
    );
}



export default Login;
