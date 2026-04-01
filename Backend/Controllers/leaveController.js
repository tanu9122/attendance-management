import Leave from "../models/LeaveModel.js"

// apply leave
export const applyLeave = async (req, res) => {
  const { leaveType, startDate, endDate, reason } = req.body;

  const days =
    (new Date(endDate) - new Date(startDate)) /
      (1000 * 60 * 60 * 24) +
    1;

  const leave = await Leave.create({
    user: req.user.id,
    leaveType,
    startDate,
    endDate,
   
    reason,
  });

  res.json(leave);
};

// my leaves
export const getMyLeaves = async (req, res) => {
  const data = await Leave.find({ user: req.user.id });
  res.json(data);
};

// admin all leaves
export const getAllLeaves = async (req, res) => {
    console.log("USERROLE",req.user.role);
  const data = await Leave.find().populate("user");
  res.json(data);
  
};

// approve/reject
export const updateLeave = async (req, res) => {
  const leave = await Leave.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );

  res.json(leave);
};