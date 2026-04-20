'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link"; // ✅ FIXED (moved here)

import { registerUser } from "../../services/auth";

export default function RegisterPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        if (password.length < 8) {
            setError("Password must be at least 8 characters");
            return;
        }

        setLoading(true);

        const result = await registerUser(email, password, name);

        if (result.success) {
            setSuccess(true);
            setTimeout(() => {
                router.push('/login'); // ✅ better redirect
            }, 2000);
        } else {
            setError(result.error);
        }

        setLoading(false);
    };

    if (success) {
        return (
            <div style={{ textAlign: 'center' }}>
                <h2>Registration successful!</h2>
                <p>Redirecting to login...</p>
            </div>
        );
    }

    return (
        <div style={{ textAlign: 'center' }}>
            <h2>Register New User</h2>

            <form onSubmit={handleSubmit}>
                <label>Name:</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <label>Email:</label>
                <input
                    type="email" // ✅ FIXED
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <label>Password:</label>
                <input
                    type="password" // ✅ FIXED
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <label>Confirm Password:</label>
                <input
                    type="password" // ✅ FIXED
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                />

                {error && <div>{error}</div>}

                <button type="submit" disabled={loading}>
                    {loading ? 'Registering...' : 'Register'}
                </button>
            </form>

            <p>Already have an account?</p>
            <Link href="/login">Login</Link> {/* ✅ FIXED */}
        </div>
    );
}
