import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../utils/AuthContext';
import apiClient from '../utils/apiClient';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { useNotification } from '../components/Notification';
const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [coupon, setCoupon] = useState('');

  const [error, setError] = useState('');
  const [msg,setMsg] = useState("")
  const { showNotification } = useNotification();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await apiClient.post('users/coupon', { "coupon":coupon });
      const data = await response.data;
      showNotification("500 credits added!")
      navigate('/extract'); // Redirect to the desired page
    } catch (err) {
       // Check if err.response and err.response.data are defined
       setError("Invalid code")
      //  setError(err?.response?.data?.message || "An unexpected error occurred.");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-indigo-800 via-purple-800 to-fuchsia-700 px-2">
    <div className="w-full max-w-md bg-slate-900 p-8 rounded-xl shadow-xl space-y-8 bg-opacity-25">
      <h2 className="text-3xl font-bold text-center text-white">Validate Invite Code</h2>
  
      {error && <p className="text-red-500 text-center">{error}</p>}
      {msg && <p className="text-green-500 text-center">{msg}</p>}
  
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <input
            type="text"
            value={coupon}
            onChange={(e) => setCoupon(e.target.value)}
            placeholder="Code"
            className="w-full p-4 bg-slate-800 bg-opacity-60 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:bg-slate-800 focus:bg-opacity-60 transition duration-200"
            required
          />
        </div>
        
      
        <div>
          <button
            type="submit"
            className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-cyan-700 transition duration-200"
          >
            Submit
          </button>
        </div>
      </form>
  
     
    </div>
  </div>
  
  );
};

export default Login;
