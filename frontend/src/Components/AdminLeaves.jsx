import { useEffect, useState } from "react";

const AdminLeaves = () => {
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState("all");
  const token = localStorage.getItem("token");

  // fetch all leaves
  const fetchLeaves = async () => {
    const res = await fetch("http://localhost:4000/api/leave/all", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await res.json();
    setData(result);
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  // Update Status
  const updateStatus = async (id, status) => {
    await fetch(`http://localhost:4000/api/leave/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });

    fetchLeaves(); 
  };

  //  filter the logic 
  const filteredData =
    filter === "all"
      ? data
      : data.filter(
          (item) => item.status?.toLowerCase() === filter
        );

  
   return (
  <div className="p-6 bg-gray-100 min-h-screen">
    
 
    <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
      Admin Leave Management
    </h2>

  
    <div className="mb-6 flex flex-wrap gap-3 justify-center">
      {["all", "pending", "approved", "rejected"].map((item) => (
        <button
          key={item}
          onClick={() => setFilter(item)}
          className={`px-4 py-2 rounded-full capitalize font-medium transition ${
            filter === item
              ? "bg-blue-600 text-white shadow-md"
              : "bg-gray-300 hover:bg-gray-400"
          }`}
        >
          {item}
        </button>
      ))}
    </div>

    {/* Data */}
    {!Array.isArray(data) ? (
      <p className="text-red-500 text-center font-medium">
        {data.message}
      </p>
    ) : filteredData.length === 0 ? (
      <p className="text-gray-500 text-center">
        No leaves found
      </p>
    ) : (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredData.map((item) => (
          <div
            key={item._id}
            className="bg-white rounded-2xl shadow-md p-5 border hover:shadow-xl transition duration-300"
          >
            {/* User */}
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              👤 {item.user?.Fullname || "Unknown User"}
            </h3>

            {/* Leave Type */}
            <p className="text-gray-600">
               Type:{" "}
              <span className="font-medium text-gray-800">
                {item.leaveType}
              </span>
            </p>

            {/* dates */}
            <p className="text-gray-600 mt-1">
               From:{" "}
              <span className="font-medium text-gray-800">
                {new Date(item.startDate).toLocaleDateString("en-IN")}
              </span>
            </p>

            <p className="text-gray-600">
              To:{" "}
              <span className="font-medium text-gray-800">
                {new Date(item.endDate).toLocaleDateString("en-IN")}
              </span>
            </p>


            {/* reason */}
            <p className="text-gray-600 mt-2">
               Reason:{" "}
              <span className="text-gray-800 font-medium">
                {item.reason}
              </span>
            </p>

            {/* Status */}
            <div className="mt-3">
              <span
                className={`px-3 py-1 rounded-full text-white text-sm ${
                  item.status === "approved"
                    ? "bg-green-500"
                    : item.status === "rejected"
                    ? "bg-red-500"
                    : "bg-yellow-500"
                }`}
              >
                {item.status}
              </span>
            </div>

            {/* Buttons */}
            <div className="mt-4 flex gap-20 w-90 ">
              <button
                onClick={() =>
                  updateStatus(item._id, "approved")
                }
                className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg transition"
              >
                Approve
              </button>

              <button
                onClick={() =>
                  updateStatus(item._id, "rejected")
                }
                className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition"
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);
};

export default AdminLeaves;