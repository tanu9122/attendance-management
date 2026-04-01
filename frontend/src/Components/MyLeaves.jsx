import { useEffect, useState } from "react";

const MyLeaves = () => {
  const [data, setData] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchLeaves = async () => {
      try {
        const res = await fetch("http://localhost:4000/api/leave/my", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const result = await res.json();
        setData(result);
        console.log(data);
      } 
      catch (err) {
        console.log(err);
      }
    };

    fetchLeaves();
  }, []);
return (
  <div className="p-6 bg-gray-100 min-h-screen">
    <h2 className="text-2xl font-bold mb-6 text-gray-800">
      My Leaves
    </h2>

    {!Array.isArray(data) ? (
      <p className="text-red-500 text-center">{data.message}</p>
    ) : data.length === 0 ? (
      <p className="text-gray-500 text-center">
        No leaves found
      </p>
    ) : (
      <div className="grid gap-4">
        {data.map((item) => (
          <div
            key={item._id}
            className="bg-white rounded-xl shadow-md p-4 border hover:shadow-lg transition"
          >
            {/* Leave Type */}
            <p className="text-gray-700 font-semibold">
              Type:{" "}
              <span className="font-normal">{item.leaveType}</span>
            </p>

            {/* Start Date */}
            <p className="text-gray-600 mt-1">
             From:{" "}
              <span className="font-medium text-gray-800">
                {new Date(item.startDate).toLocaleDateString("en-IN")}
              </span>
            </p>

            {/* End Date */}
            <p className="text-gray-600 mt-1">
             To:{" "}
              <span className="font-medium text-gray-800">
                {new Date(item.endDate).toLocaleDateString("en-IN")}
              </span>
            </p>

            {/* Reason */}
            <p className="text-gray-600 mt-1">
               Reason:{" "}
              <span className="text-gray-800 font-medium">
                {item.reason}
              </span>
            </p>

            {/* Status */}
            <p className="mt-3">
              Status:{" "}
              <span
                className={`px-2 py-1 rounded text-white text-sm ${
                  item.status === "approved"
                    ? "bg-green-500"
                    : item.status === "rejected"
                    ? "bg-red-500"
                    : "bg-yellow-500"
                }`}
              >
                {item.status}
              </span>
            </p>
          </div>
        ))}
      </div>
    )}
  </div>
);

};

export default MyLeaves;