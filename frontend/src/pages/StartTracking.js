import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const StartTracking = () => {
  const [isRegistered, setIsRegistered] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (form.email && form.password) {
      try {
        const response = await fetch('http://localhost:5000/api/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            full_name: form.email.split('@')[0], // Use email prefix as name
            email: form.email,
            phone: '',
            date_of_birth: null,
            password: form.password
          }),
        });

        const data = await response.json();
        
        if (response.ok) {
          setIsRegistered(true);
          setError("");
          setTimeout(() => navigate("/"), 1000);
        } else {
          setError(data.error || "Registration failed. Please try again.");
        }
      } catch (error) {
        setError("Network error. Please check your connection and try again.");
      }
    } else {
      setError("Please fill all fields.");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: form.email,
          password: form.password
        }),
      });

      const data = await response.json();
      
      if (response.ok) {
        login(data.user);
        setError("");
        setTimeout(() => navigate("/dashboard"), 1000);
      } else {
        setError(data.error || "Invalid credentials.");
      }
    } catch (error) {
      setError("Network error. Please check your connection and try again.");
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-md mx-auto px-4">
        <h1 className="text-3xl font-bold text-blue-700 mb-8 text-center">Start Tracking</h1>
        {!isRegistered ? (
          <form className="bg-white rounded shadow p-6" onSubmit={handleSignup}>
            <h2 className="text-lg font-semibold mb-4">Sign Up</h2>
            <div className="mb-4">
              <label className="block mb-1 font-medium">Email</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} className="w-full border rounded px-3 py-2" required />
            </div>
            <div className="mb-4">
              <label className="block mb-1 font-medium">Password</label>
              <input type="password" name="password" value={form.password} onChange={handleChange} className="w-full border rounded px-3 py-2" required />
            </div>
            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded font-semibold hover:bg-blue-700 transition">Sign Up</button>
            {error && <div className="mt-4 text-red-600">{error}</div>}
          </form>
        ) : (
          <form className="bg-white rounded shadow p-6" onSubmit={handleLogin}>
            <h2 className="text-lg font-semibold mb-4">Login</h2>
            <div className="mb-4">
              <label className="block mb-1 font-medium">Email</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} className="w-full border rounded px-3 py-2" required />
            </div>
            <div className="mb-4">
              <label className="block mb-1 font-medium">Password</label>
              <input type="password" name="password" value={form.password} onChange={handleChange} className="w-full border rounded px-3 py-2" required />
            </div>
            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded font-semibold hover:bg-blue-700 transition">Login</button>
            {error && <div className="mt-4 text-red-600">{error}</div>}
          </form>
        )}
      </div>
    </div>
  );
};

export default StartTracking; 