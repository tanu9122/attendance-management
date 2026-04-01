import Attendance from "../models/Attendance.js";


export const markAttendance = async (req, res) => {
  const today = new Date().toDateString();

  const alreadyMarked = await Attendance.findOne({
    user: req.user.id,
    date: { $gte: new Date(today) }
  });

  if (alreadyMarked) {
    return res.json({ message: "Already marked today" });
  }

  const attendance = await Attendance.create({
    user: req.user.id,
    status: "present"
  });
console.log("Saved:",attendance);
  res.json(attendance);
};

 export const getMyAttendance = async (req, res) => {
  const data = await Attendance.find({ user: req.user.id });
  res.json(data);
};

 export const getAllAttendance = async (req, res) => {
  const data = await Attendance.find().populate("user");
  res.json(data);
};
