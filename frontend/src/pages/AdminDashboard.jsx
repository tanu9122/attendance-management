import AdminLeaves from "../Components/AdminLeaves";
import AdminAttendance from "../Components/AdminAttendance";
const AdminDashboard = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Admin Dashboard
      </h1>

      <AdminLeaves />
     
    </div>
  );
};

export default AdminDashboard;