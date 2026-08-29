import "./Signup.css";
import bg from "../assets/bg-signup.png";
import robot from "../assets/robot.png";
import google from "../assets/google.png";
import { FiUser, FiMail, FiLock } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useGoogleLogin } from "@react-oauth/google";

function Signup() {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);

    const redirectByRole = (user) => {
        navigate(user.role === "admin" ? "/admin" : "/home");
    };

    const handleSignup = async () => {
        setLoading(true);
        setError("");
        try {
            const response = await fetch("https://krishimitra-backend-c19c.onrender.com/api/auth/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, password }),
            });
            const data = await response.json();
            if (response.ok) {
                localStorage.setItem("token", data.token);
                localStorage.setItem("user", JSON.stringify(data.user));
                redirectByRole(data.user);
            } else {
                setError(data.message);
            }
        } catch (err) {
            setError("Server not reachable!");
        }
        setLoading(false);
    };

    const googleSignup = useGoogleLogin({
        onSuccess: async (tokenResponse) => {
            setGoogleLoading(true);
            setError("");
            try {
                const response = await fetch("https://krishimitra-backend-c19c.onrender.com/api/auth/google", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ access_token: tokenResponse.access_token }),
                });
                const data = await response.json();
                if (response.ok) {
                    localStorage.setItem("token", data.token);
                    localStorage.setItem("user", JSON.stringify(data.user));
                    redirectByRole(data.user);
                } else {
                    setError(data.message || "Google signup failed");
                }
            } catch (err) {
                setError("Server not reachable!");
            }
            setGoogleLoading(false);
        },
        onError: () => setError("Google signup failed"),
    });

    return (
        <div className="signup" style={{ backgroundImage: `url(${bg})` }}>
            <div className="overlay">
                <div className="logo">
                    <img src={robot} />
                    <h2>KrishiMitra AI</h2>
                </div>
                <h1>Join KrishiMitra AI!</h1>
                <p className="subtitle">Create your account for personalized farming assistance</p>
                <div className="card">
                    {error && <p style={{ color: "red", textAlign: "center", marginBottom: "10px" }}>{error}</p>}
                    <div className="input">
                        <FiUser />
                        <input placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div className="input">
                        <FiMail />
                        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className="input">
                        <FiLock />
                        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    <button className="signupBtn" onClick={handleSignup} disabled={loading}>
                        {loading ? "Signing Up..." : "Sign Up"}
                    </button>
                    <div className="login">
                        Already have an account?
                        <Link to="/login" style={{ marginLeft: "8px", textDecoration: "none", fontWeight: "700", color: "#203b20" }}>
                            Log In
                        </Link>
                    </div>
                </div>
                <div className="divider">
                    <div></div>
                    Or sign up with
                    <div></div>
                </div>
                <button className="googleBtn" onClick={() => googleSignup()} disabled={googleLoading}>
                    <img src={google} />
                </button>
                <p className="footer">Securely powered by KrishiMitra AI</p>
            </div>
        </div>
    );
}

export default Signup;