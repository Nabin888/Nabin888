import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const user = JSON.parse(localStorage.getItem("mindspaceUser")) || { email: "user@example.com" };
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleUpdate = (e) => {
    e.preventDefault();
    localStorage.setItem("mindspaceUser", JSON.stringify({ email, password: password || user.password }));
    setMessage("Profile updated!");
  };

  const handleLogout = () => {
    localStorage.removeItem("mindspaceSession");
    setTimeout(() => navigate("/"), 500);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-md mx-auto px-4">
        <h1 className="text-3xl font-bold text-blue-700 mb-8 text-center">Profile & Settings</h1>
        <form className="bg-white rounded shadow p-6 mb-6" onSubmit={handleUpdate}>
          <div className="mb-4">
            <label className="block mb-1 font-medium">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full border rounded px-3 py-2" required />
          </div>
          <div className="mb-4">
            <label className="block mb-1 font-medium">Change Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full border rounded px-3 py-2" placeholder="Leave blank to keep current" />
          </div>
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded font-semibold hover:bg-blue-700 transition">Update Profile</button>
          {message && <div className="mt-4 text-green-600">{message}</div>}
        </form>
        <button onClick={handleLogout} className="w-full bg-red-500 text-white px-6 py-2 rounded font-bold hover:bg-red-600 transition">Logout</button>
      </div>
    </div>
  );
};

export default Profile; 