"use client";

import { useState } from "react";

export default function AuthPanel({ currentUser, onAuthChange }) {
    const [mode, setMode] = useState("login");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const endpoint =
                mode === "login" ? "/api/auth/login" : "/api/auth/signup";

            const payload =
                mode === "login"
                    ? { email, password }
                    : { name, email, password };

            const response = await fetch(endpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Authentication failed");
            }

            setName("");
            setEmail("");
            setPassword("");

            if (onAuthChange) {
                onAuthChange(data.user);
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    async function handleLogout() {
        setLoading(true);
        setError("");

        try {
            const response = await fetch("/api/auth/logout", {
                method: "POST",
            });

            if (!response.ok) {
                throw new Error("Logout failed");
            }

            if (onAuthChange) {
                onAuthChange(null);
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    if (currentUser) {
        return (
            <section className="glass-panel mb-8 rounded-3xl p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <p className="text-sm text-[#9aa7b1]">Logged in as</p>
                        <h2 className="text-2xl font-semibold text-[#edf3f7]">
                            {currentUser.name}
                        </h2>
                        <p className="text-sm text-[#b6c2c9]">{currentUser.email}</p>

                        <div className="mt-3 flex flex-wrap gap-3 text-sm text-[#c8d2d8]">
                            <span className="rounded-full border border-[#24313a] bg-[#0d1217] px-3 py-1">
                                Purchases: {currentUser.purchaseCount || 0}
                            </span>

                            <span className="rounded-full border border-[#24313a] bg-[#0d1217] px-3 py-1">
                                Total spent: €{currentUser.totalSpent || 0}
                            </span>
                        </div>
                    </div>

                    <button
                        onClick={handleLogout}
                        disabled={loading}
                        className="rounded-xl bg-[#8c3631] px-4 py-2 font-semibold text-white transition hover:bg-[#742824] disabled:opacity-60"
                    >
                        {loading ? "Logging out..." : "Logout"}
                    </button>
                </div>

                {error && <p className="mt-3 text-sm text-[#f29a8f]">{error}</p>}
            </section>
        );
    }

    return (
        <section className="glass-panel mb-8 rounded-3xl p-5">
            <div className="mb-4 flex gap-2">
                <button
                    onClick={() => setMode("login")}
                    className={`rounded-xl px-4 py-2 font-semibold ${mode === "login"
                            ? "bg-[#cf6b46] text-white"
                            : "bg-[#10171d] text-[#c8d2d8]"
                        }`}
                >
                    Login
                </button>

                <button
                    onClick={() => setMode("signup")}
                    className={`rounded-xl px-4 py-2 font-semibold ${mode === "signup"
                            ? "bg-[#cf6b46] text-white"
                            : "bg-[#10171d] text-[#c8d2d8]"
                        }`}
                >
                    Sign up
                </button>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3">
                {mode === "signup" && (
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Name"
                        required
                        className="dark-control w-full rounded-xl px-3 py-2"
                    />
                )}

                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    required
                    className="dark-control w-full rounded-xl px-3 py-2"
                />

                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    required
                    minLength={6}
                    className="dark-control w-full rounded-xl px-3 py-2"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-xl bg-[#cf6b46] px-4 py-2 font-semibold text-white transition hover:bg-[#b95f3d] disabled:opacity-60"
                >
                    {loading
                        ? "Please wait..."
                        : mode === "login"
                            ? "Login"
                            : "Create Account"}
                </button>
            </form>

            {error && <p className="mt-3 text-sm text-[#f29a8f]">{error}</p>}
        </section>
    );
}