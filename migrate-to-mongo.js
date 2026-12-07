import mongoose from "mongoose";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import BlogPost from "./src/models/BlogPost.js";
import TutorialItem from "./src/models/TutorialItem.js";
import FeatureItem from "./src/models/FeatureItem.js";
import TeamMember from "./src/models/TeamMember.js";
import Category from "./src/models/Category.js";

dotenv.config();
const uri = process.env.MONGO_URI;
if (!uri) { console.error("MONGO_URI not set"); process.exit(1); }

const store = JSON.parse(fs.readFileSync(path.resolve("data/store.json"), "utf8"));
const strip = (d) => { const { _id, ...rest } = d; return rest; };

await mongoose.connect(uri);
const jobs = [
  ["blogs", BlogPost],
  ["tutorials", TutorialItem],
  ["features", FeatureItem],
  ["team-members", TeamMember],
];
for (const [key, Model] of jobs) {
  const docs = store[key] || [];
  if (docs.length) {
    await Model.insertMany(docs.map(strip));
    console.log(key, "->", docs.length);
  }
}
const cats = Object.keys(store).filter((k) => k.startsWith("categories-"))
  .flatMap((k) => store[k] || []);
if (cats.length) {
  await Category.insertMany(cats.map(strip));
  console.log("categories ->", cats.length);
}
await mongoose.disconnect();
console.log("migration done");
