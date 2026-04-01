import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import { useNavigate,Link } from 'react-router-dom'
const Login = () => {
    const navigate=useNavigate();
 const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:4000/api/auth/login",
        formData
      );

      console.log(res.data);      
      localStorage.setItem("token", res.data.token);

      alert("Login Successfull!!");
      navigate("/dashboard");
      

    } catch (error) {
      console.log(error.response?.data);
     
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-indigo-600">
      
      <div className="bg-white p-8 rounded-xl shadow-xl w-[320px]">
        <h1 className="text-2xl font-bold text-center mb-6">Login</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          
          <input
            type="email"
            placeholder="Email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="border p-2 rounded-md"
          />

          <input
            type="password"
            placeholder="Password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="border p-2 rounded-md"
          />

          <button
            type="submit"
            className="bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 hover:curser-pointer"
          >
            Login
          </button>
          <Link to="/"><p className='text-blue-500 text-sm text-center hover:underline'> Create an Acoount</p></Link>
        </form>
      </div>
    </div>
  ); 
}

export default Login