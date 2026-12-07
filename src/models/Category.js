import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    type: { type: String, required: true, enum: ["tutorial", "feature", "blog", "team"] },
    name: { type: String, required: true },
    slug: { type: String, required: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Category", categorySchema);
