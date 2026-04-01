// import React from "react";
// import AttendanceButton from "../Components/AttendanceButton";
// import MyAttendance from "../Components/MyAttendance";

// const Dashboard = () => {
//   return (
//     <div className="p-5">
//       <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

//       <AttendanceButton />

//       <div className="mt-5">
//         <MyAttendance />
//       </div>
//     </div>
//   );
// };

// export default Dashboard;
import React from "react";
import { useNavigate } from "react-router-dom";

import AttendanceButton from "../Components/AttendanceButton";
import MyAttendance from "../Components/MyAttendance";
import ApplyLeave from "../Components/LeaveForm";
import MyLeaves from "../Components/MyLeaves";
const Dashboard = () => {
    const navigate=useNavigate();
 return (
  <div className="p-6 bg-gray-100 min-h-screen">
    
  
    <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">
      Dashboard
    </h1>

   
    <div className="grid md:grid-cols-2 gap-6">
      
      {/* Attendance */}
      <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">
           Mark Your Attendance
        </h2>
        <div className="flex justify-center">
          <AttendanceButton />
        </div>
      </div>

      {/* Apply Leave */}
      <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">
          Apply Leave
        </h2>
        <ApplyLeave />
      </div>

      {/*  My Leaves */}
      <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition md:col-span-2">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">
        
        </h2>
        <MyLeaves />
      </div>

      {/*  Attendance Records */}
      <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition md:col-span-2">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">
           My Attendance Records
        </h2>
        <MyAttendance />
      </div>
    </div>

    
    <div className="mt-8 flex justify-center">
      <button
        onClick={() => navigate("/admin")}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow-md transition"
      >
        Go to Admin Panel
      </button>
    </div>
  </div>
);
};

export default Dashboard;
