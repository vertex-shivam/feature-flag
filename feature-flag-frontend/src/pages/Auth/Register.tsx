
import { useState, type FormEvent } from "react";
import { apiRequest } from "@/api/api";
import "./Auth.css";
import { Link } from "react-router";

function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);


    const [message, setMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        // const formData = new FormData(event.currentTarget);
        //
        // const name = formData.get("name") as string;
        // const email = formData.get("email") as string;
        // const password = formData.get("password") as string;
        // const confirmPassword = formData.get("confirmPassword") as string;

        const formData = new FormData(event.currentTarget);

        const name = formData.get("name");
        const email = formData.get("email");
        const password = formData.get("password");
        const confirmPassword = formData.get("confirmPassword");

        if (password !== confirmPassword) {
            setMessage("Passwords do not match.");
            return;
        }

        setIsLoading(true);
        setMessage("");

        try {
            await apiRequest("/api/auth/register", "POST", {
                name,
                email,
                password,
            });

            setMessage("Account created successfully!");
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Registration failed."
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
                        <h1>Create an account</h1>
                        <p>Get started with your Flagify account.</p>
                    </div>

                    <form className="auth-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Full name</label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                placeholder="Enter your full name"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Email address</label>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                placeholder="you@example.com"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">Password</label>

                            <div className="password-input">
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Create a password"
                                    minLength={8}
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

                        <div className="form-group">
                            <label htmlFor="confirm-password">
                                Confirm password
                            </label>

                            <div className="password-input">
                                <input
                                    id="confirm-password"
                                    name="confirmPassword"
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="Confirm your password"
                                    minLength={8}
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword(
                                            !showConfirmPassword
                                        )
                                    }
                                >
                                    {showConfirmPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        <button
                            className="auth-submit"
                            type="submit"
                            disabled={isLoading}
                        >
                            {isLoading ? "Creating account..." : "Create account"}
                        </button>
                    </form>
                    {message && <p className="auth-message">{message}</p>}

                    <p className="auth-footer">
                        Already have an account?{" "}
                        <Link to="/login">Sign in</Link>
                    </p>
                </div>

                <p className="auth-copyright">
                    © 2026 Flagify. All rights reserved.
                </p>
            </main>
        </div>
    );
}

export default Register;
