import BlogPost from "../models/BlogPost.js";
import TutorialItem from "../models/TutorialItem.js";
import FeatureItem from "../models/FeatureItem.js";
import Category from "../models/Category.js";
import TeamMember from "../models/TeamMember.js";
import * as crud from "./crudController.js";
import {
  blogPostSeed,
  tutorialCategorySeed,
  featureCategorySeed,
  tutorialItemSeed,
  featureItemSeed,
  teamCategorySeed,
  teamMemberSeed,
} from "./seedData.js";

const pick = (body, fields) => {
  const data = {};
  fields.forEach((f) => {
    if (body[f] !== undefined) data[f] = body[f];
  });
  return data;
};

// ---------- Blogs ----------
const blogFields = ["title", "excerpt", "content", "image", "category", "author", "date", "readTime", "order"];

export const listBlogs = async (req, res) => {
  try {
    res.json(await crud.listItems(BlogPost, "blogs", blogPostSeed));
  } catch (err) {
    res.status(500).json({ error: "Failed to load blogs" });
  }
};

export const createBlog = async (req, res) => {
  try {
    res.status(201).json(await crud.createItem(BlogPost, "blogs", pick(req.body, blogFields)));
  } catch (err) {
    res.status(400).json({ error: "Failed to create blog" });
  }
};

export const updateBlog = async (req, res) => {
  const updated = await crud.updateItem(BlogPost, "blogs", req.params.id, pick(req.body, blogFields));
  if (!updated) return res.status(404).json({ error: "Not found" });
  res.json(updated);
};

export const deleteBlog = async (req, res) => {
  const removed = await crud.deleteItem(BlogPost, "blogs", req.params.id);
  if (!removed) return res.status(404).json({ error: "Not found" });
  res.json({ success: true });
};

// ---------- Tutorial items ----------
const tutorialFields = ["title", "desc", "label", "tab", "icon", "videoId", "order"];

export const listTutorials = async (req, res) => {
  try {
    res.json(await crud.listItems(TutorialItem, "tutorials", tutorialItemSeed));
  } catch (err) {
    res.status(500).json({ error: "Failed to load tutorials" });
  }
};

export const createTutorial = async (req, res) => {
  try {
    res.status(201).json(await crud.createItem(TutorialItem, "tutorials", pick(req.body, tutorialFields)));
  } catch (err) {
    res.status(400).json({ error: "Failed to create tutorial" });
  }
};

export const updateTutorial = async (req, res) => {
  const updated = await crud.updateItem(TutorialItem, "tutorials", req.params.id, pick(req.body, tutorialFields));
  if (!updated) return res.status(404).json({ error: "Not found" });
  res.json(updated);
};

export const deleteTutorial = async (req, res) => {
  const removed = await crud.deleteItem(TutorialItem, "tutorials", req.params.id);
  if (!removed) return res.status(404).json({ error: "Not found" });
  res.json({ success: true });
};

// ---------- Next Wave features ----------
const featureFields = ["name", "icon", "image", "short", "description", "info", "categories", "isNew", "order"];

export const listFeatures = async (req, res) => {
  try {
    res.json(await crud.listItems(FeatureItem, "features", featureItemSeed));
  } catch (err) {
    res.status(500).json({ error: "Failed to load features" });
  }
};

export const createFeature = async (req, res) => {
  try {
    res.status(201).json(await crud.createItem(FeatureItem, "features", pick(req.body, featureFields)));
  } catch (err) {
    res.status(400).json({ error: "Failed to create feature" });
  }
};

export const updateFeature = async (req, res) => {
  const updated = await crud.updateItem(FeatureItem, "features", req.params.id, pick(req.body, featureFields));
  if (!updated) return res.status(404).json({ error: "Not found" });
  res.json(updated);
};

export const deleteFeature = async (req, res) => {
  const removed = await crud.deleteItem(FeatureItem, "features", req.params.id);
  if (!removed) return res.status(404).json({ error: "Not found" });
  res.json({ success: true });
};

// ---------- Team members ----------
const teamFields = ["name", "category", "role", "image", "social", "order"];

export const listTeamMembers = async (req, res) => {
  try {
    res.json(await crud.listItems(TeamMember, "team-members", teamMemberSeed));
  } catch (err) {
    res.status(500).json({ error: "Failed to load team members" });
  }
};

export const createTeamMember = async (req, res) => {
  try {
    res.status(201).json(await crud.createItem(TeamMember, "team-members", pick(req.body, teamFields)));
  } catch (err) {
    res.status(400).json({ error: "Failed to create member" });
  }
};

export const updateTeamMember = async (req, res) => {
  const updated = await crud.updateItem(TeamMember, "team-members", req.params.id, pick(req.body, teamFields));
  if (!updated) return res.status(404).json({ error: "Not found" });
  res.json(updated);
};

export const deleteTeamMember = async (req, res) => {
  const removed = await crud.deleteItem(TeamMember, "team-members", req.params.id);
  if (!removed) return res.status(404).json({ error: "Not found" });
  res.json({ success: true });
};

// ---------- Categories ----------
const categoryFields = ["type", "name", "slug", "order"];
const slugify = (name) => name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export const listCategories = async (req, res) => {
  const { type } = req.query;
  try {
    const seed =
      type === "tutorial" ? tutorialCategorySeed :
      type === "feature" ? featureCategorySeed :
      type === "team" ? teamCategorySeed : [];
    let docs = await crud.listItems(Category, `categories-${type || "all"}`, seed);
    if (type) docs = docs.filter((c) => c.type === type);
    res.json(docs);
  } catch (err) {
    res.status(500).json({ error: "Failed to load categories" });
  }
};

export const createCategory = async (req, res) => {
  const { type, name } = req.body || {};
  if (!type || !name) return res.status(400).json({ error: "type and name are required" });
  try {
    res.status(201).json(await crud.createItem(Category, `categories-${type}`, {
      ...pick(req.body, categoryFields),
      slug: slugify(req.body.slug || name),
    }));
  } catch (err) {
    res.status(400).json({ error: "Failed to create category" });
  }
};

export const updateCategory = async (req, res) => {
  const data = pick(req.body, categoryFields);
  if (data.name && !req.body.slug) data.slug = slugify(data.name);
  const updated = await crud.updateItem(Category, `categories-${req.body.type || "all"}`, req.params.id, data);
  if (!updated) return res.status(404).json({ error: "Not found" });
  res.json(updated);
};

export const deleteCategory = async (req, res) => {
  const removed = await crud.deleteItem(Category, `categories-${req.query.type || "all"}`, req.params.id);
  if (!removed) return res.status(404).json({ error: "Not found" });
  res.json({ success: true });
};
