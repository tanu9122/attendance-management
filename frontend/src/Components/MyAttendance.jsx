import { useEffect, useState } from "react";

const MyAttendance = () => {
  const [data, setData] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const res = await fetch("http://localhost:4000/api/attendance/my", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const result = await res.json();
        console.log(result); 
        setData(result);
      } catch (err) {
        console.log(err);
      }
    };

    fetchAttendance();
  }, []);

  return (
    <div>
      {data.length === 0 ? (
        <p>No attendance found</p>
      ) : (
        data.map((item) => (
          <div key={item._id}>
            <p>Date: {new Date(item.date).toLocaleDateString("en-IN")}</p>
          <p className={item.status === "present" ? "text-green-600" : "text-red-600"}>
  Status: {item.status}
</p>
          </div>
        ))
      )}
    </div>
  );
};

export default MyAttendance;