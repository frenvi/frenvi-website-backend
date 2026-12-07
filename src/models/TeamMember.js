import mongoose from "mongoose";

const teamMemberSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, default: "" },
    role: { type: String, default: "" },
    image: { type: String, default: "" },
    social: { type: mongoose.Schema.Types.Mixed, default: [] },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("TeamMember", teamMemberSchema);
