import { useState } from "react";
import { useAuthStore } from "../store/authStore";
import api from "../services/api";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const setAuth = useAuthStore((state) => state.setAuth);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
        const res = await api.post("/login", {
            email,
            password,
        });

        // localStorage.setItem("token", res.data.token);
        setAuth(res.data.user, res.data.token);
        window.location.href = "/dashboard";
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center h-screen">
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
            <h1 className="text-2xl font-bold text-center mb-6 text-black">
            POS System Login
            </h1>

            {error && (
            <p className="text-red-500 text-sm text-center mb-4">{error}</p>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
            <input
                type="email"
                placeholder="Email"
                className="w-full p-3 border rounded-lg"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                className="w-full p-3 border rounded-lg"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button
                disabled={loading}
                className="w-full bg-blue-600 text-white p-3 rounded-lg"
            >
                {loading ? "Logging in..." : "Login"}
            </button>
            </form>
        </div>
        </div>
    );
}