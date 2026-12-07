import mongoose from "mongoose";

const featureItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    icon: { type: String, default: "" },
    image: { type: String, default: "" },
    short: { type: String, default: "" },
    description: { type: String, default: "" },
    info: { type: String, default: "" },
    categories: { type: [String], default: [] },
    isNew: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("FeatureItem", featureItemSchema);
