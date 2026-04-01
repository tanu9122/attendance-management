import React from "react";
import API from "../services/api";

const AttendanceButton = () => {

  const handleAttendance = async () => {
    try {
      const res = await API.post("/attendance/mark");
      alert(res.data.message || "Attendance Marked ");
    } catch (error) {
      alert(error.response?.data?.message || "Error");
    }
    console.log("CLICKED");
  };

  return (
    <button 
      onClick={handleAttendance}
      className="bg-green-500 text-white px-4 py-2 rounded"
    >
      Mark Attendance
    </button>
  );
};

export default AttendanceButton;