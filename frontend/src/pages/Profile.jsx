import { useEffect, useState } from "react";

const Profile = () => {
  const [user, setUser] = useState(null);
  const token = localStorage.getItem("token");

  const fetchProfile = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/auth/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setUser(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (!user) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md">
        
        <h2 className="text-2xl font-bold text-center mb-6">
          My Profile
        </h2>

        <div className="space-y-4">
          
          <div>
            <p className="text-gray-500">Full Name</p>
            <p className="font-semibold">{user.Fullname}</p>
          </div>

          <div>
            <p className="text-gray-500">Email</p>
            <p className="font-semibold">{user.email}</p>
          </div>

          <div>
            <p className="text-gray-500">Role</p>
            <p className="font-semibold capitalize">{user.role}</p>
          </div>

          <div>
            <p className="text-gray-500">Date of Joining</p>
            <p className="font-semibold">
              {new Date(user.date).toLocaleDateString("en-IN")}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Profile;