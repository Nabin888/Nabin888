import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dob, setDob] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !phone || !dob || !password || !confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    
    try {
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          full_name: name,
          email: email,
          phone: phone,
          date_of_birth: dob,
          password: password
        }),
      });

      const data = await response.json();
      
      if (response.ok) {
        // Auto-login after successful registration
        const loginResponse = await fetch('http://localhost:5000/api/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: email,
            password: password
          }),
        });

        const loginData = await loginResponse.json();
        
        if (loginResponse.ok) {
          login(loginData.user);
          navigate('/dashboard');
        } else {
          alert('Registration successful! Please login.');
          navigate('/login');
        }
      } else {
        setError(data.error || 'Registration failed. Please try again.');
      }
    } catch (error) {
      setError('Network error. Please check your connection and try again.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-20 animate-float-slow"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-indigo-200 rounded-full opacity-30 animate-float-medium"></div>
        <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-purple-200 rounded-full opacity-25 animate-float-fast"></div>
        <div className="absolute top-1/2 right-1/3 w-12 h-12 bg-pink-200 rounded-full opacity-20 animate-float-slow"></div>
        
        {/* Moving Clouds */}
        <div className="cloud-bg">
          <svg className="absolute left-0 top-10 animate-cloud-slow opacity-60" width="120" height="60" viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="60" cy="30" rx="60" ry="30" fill="#e0e7ef" />
          </svg>
          <svg className="absolute right-10 top-24 animate-cloud-medium opacity-50" width="90" height="40" viewBox="0 0 90 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="45" cy="20" rx="45" ry="20" fill="#d1e3fa" />
          </svg>
          <svg className="absolute left-1/2 top-40 animate-cloud-fast opacity-40" width="70" height="30" viewBox="0 0 70 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="35" cy="15" rx="35" ry="15" fill="#cbeafe" />
          </svg>
        </div>
      </div>

      <div className="relative z-10 flex w-full max-w-4xl bg-white/90 backdrop-blur-sm rounded-xl shadow-2xl border border-white/20 overflow-hidden">
        {/* Mental Health Image */}
        <div className="hidden lg:block lg:w-1/2 relative">
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&h=600&q=80"
            alt="Mental wellness nature therapy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent"></div>
          <div className="absolute bottom-6 left-6 text-white">
            <h3 className="text-2xl font-bold mb-2">Start Your Journey</h3>
            <p className="text-blue-100">Join thousands of users improving their mental wellness</p>
          </div>
        </div>
        
        {/* Register Form */}
        <div className="w-full lg:w-1/2 p-8">
          <div className="flex flex-col items-center mb-6">
            <Logo size="xlarge" className="mb-4" />
            <h2 className="text-3xl font-bold text-center mb-2 text-gray-800">Create your account</h2>
            <p className="text-center text-gray-500 text-sm mb-2">
              Or <Link to="/login" className="text-blue-600 hover:underline">sign in to your existing account</Link>
            </p>
          </div>
          {error && <div className="text-red-500 text-sm mb-2 text-center">{error}</div>}
          <form className="space-y-4" onSubmit={handleSubmit} autoComplete="off">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:border-blue-400"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoComplete="off"
            />
            <input
              type="email"
              placeholder="Email address"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:border-blue-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="off"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:border-blue-400"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              autoComplete="off"
            />
            <input
              type="date"
              placeholder="dd-mm-yyyy"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:border-blue-400"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              required
              autoComplete="off"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:border-blue-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="off"
            />
            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:border-blue-400"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              autoComplete="off"
            />
            <button
              type="submit"
              className="w-full py-2 font-semibold text-white bg-blue-600 rounded hover:bg-blue-700 text-lg mt-2 transition-colors"
            >
              Create account
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register; 