import { useState } from "react";

const ApplyLeave = () => {
  const [form, setForm] = useState({
    leaveType: "casual",
    startDate: "",
    endDate: "",
    reason: "",
  });

  const token = localStorage.getItem("token");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:4000/api/leave/apply", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(form), 
    });

    const data = await res.json();
    alert(data.message || "Leave Applied");
  };

  return (
      <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-md space-y-4"
    >
      

      {/* Leave Type */}
      <select
        value={form.leaveType}
        onChange={(e) =>
          setForm({ ...form, leaveType: e.target.value })
        }
        className="w-full border p-2 rounded-lg"
      >
        <option value="casual">Casual</option>
        <option value="sick">Sick</option>
        <option value="paid">Paid</option>
      </select>

      {/* Start Date */}
      <div>
        <label className="text-gray-600 text-sm">
          Start Date
        </label>
        <input
          type="date"
          value={form.startDate}
          onChange={(e) =>
            setForm({ ...form, startDate: e.target.value })
          }
          className="w-full border p-2 rounded-lg mt-1"
        />
      </div>

      {/* End Date */}
      <div>
        <label className="text-gray-600 text-sm">
          End Date
        </label>
        <input
          type="date"
          value={form.endDate}
          min={form.startDate} 
          onChange={(e) =>
            setForm({ ...form, endDate: e.target.value })
          }
          className="w-full border p-2 rounded-lg mt-1"
        />
      </div>

      {/* Reason */}
      <input
        type="text"
        placeholder="Enter reason"
        value={form.reason}
        onChange={(e) =>
          setForm({ ...form, reason: e.target.value })
        }
        className="w-full border p-2 rounded-lg"
      />

      {/* Button */}
      <button className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg">
        Apply Leave
      </button>
    </form>
  );
};

export default ApplyLeave;