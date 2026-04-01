import { useEffect, useState } from "react";

const AdminAttendance = () => {
  const [data, setData] = useState([]);
  const token = localStorage.getItem("token");

  const fetchAttendance = async () => {
    const res = await fetch("http://localhost:4000/api/attendance/all", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await res.json();
    setData(result);
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  return (
    <div className="bg-white p-6 rounded-xl shadow-md mt-6">
      <h2 className="text-xl font-semibold mb-4">
         All Attendance (Admin)
      </h2>

      {!Array.isArray(data) ? (
        <p className="text-red-500">{data.message}</p>
      ) : data.length === 0 ? (
        <p className="text-gray-500">No attendance found</p>
      ) : (
        <div className="grid gap-4">
          {data.map((item) => (
            <div
              key={item._id}
              className="border p-4 rounded-lg shadow-sm"
            >
              <p>
                 <strong>{item.user?.Fullname}</strong>
              </p>

              <p>
                 {item.user?.email}
              </p>

              <p>
                {new Date(item.date).toLocaleDateString("en-IN")}
              </p>

              <p className="text-green-600 font-medium">
                 Present
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminAttendance;