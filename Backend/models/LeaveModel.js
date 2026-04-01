import mongoose from "mongoose";

const leaveSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  
  leaveType: {
  type: String,
  enum: ["casual", "sick", "paid"],
  required: true,
},
startDate: {
  type: Date,
  required: true,
},
endDate: {
  type: Date,
  required: true,
},
reason: String,
status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending"}
// totalDays: Number,
  
});
export default mongoose.model("Leave", leaveSchema);