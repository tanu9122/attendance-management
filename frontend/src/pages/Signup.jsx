import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Navigate, useNavigate } from "react-router-dom";
const Signup = () => {
    const navigate=useNavigate();
  const [formData, setform] = useState({
    Fullname: "",
    email: "",
    password: "",
    date: "",
    role: ""
  });

  const handleChange = (e) => {
    setform({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    console.log("form submited!!!");
    console.log(formData);
try{
    const res=await axios.post("http://localhost:4000/api/auth/signup",
        formData
    )
    console.log(res.data);
    navigate("/login")
    
}
catch(error){
    console.log(error.response?.data);
}

  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-500 ">
      
      <div className="bg-white p-8 rounded-xl shadow-xl w-[320px]">
        <h1 className="text-2xl font-bold text-center mb-6">Signup</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          
          <input
            type="text"
            placeholder="Fullname"
            name="Fullname"
            value={formData.Fullname}
            onChange={handleChange}
            className="border-2 border-gray-200 p-2 rounded-3xl focus:outline-none focus:ring-2 focus:ring-blue-200"
          />

          <input
            type="email"
            placeholder="Email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="border-2 border-gray-200 p-2 rounded-3xl focus:outline-none focus:ring-2 focus:ring-blue-200"
          />

          <input
            type="password"
            placeholder="Password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="border-2 border-gray-200 p-2 rounded-3xl focus:outline-none focus:ring-2 focus:ring-blue-200"
          />

          <input
            name="date"
            placeholder="date of joining"
            type="Date"
                     value={formData.date}
            onChange={handleChange}
            className="border-2 border-gray-200 p-2 rounded-3xl focus:outline-none focus:ring-2 focus:ring-blue-200 text-gray-500"
          />

          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="border-2 border-gray-200 p-2 rounded-3xl focus:outline-none focus:ring-2 focus:ring-blue-200 text-gray-500"
          >
            <option value="">Select Role</option>
            <option value="Admin">Admin</option>
            <option value="Employee">Employee</option>
          </select>

          <button
            type="submit"
            className="bg-blue-500 text-white py-2 rounded-3xl hover:bg-blue-600 transition"
          >
            Create Account
          </button>
         <Link to="/login"><h1 className="text-blue-500 hover:underline text-center text-sm">Already register? Login</h1></Link> 

        </form>
      </div>
    </div>
  );
};

export default Signup;