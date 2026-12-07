import mongoose from "mongoose";

const tutorialItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    desc: { type: String, default: "" },
    label: { type: String, default: "" },
    tab: { type: String, default: "all" },
    icon: { type: String, default: "" },
    videoId: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("TutorialItem", tutorialItemSchema);
