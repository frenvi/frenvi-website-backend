import mongoose from "mongoose";
import fs from "fs";
import path from "path";

const FILE = path.resolve(process.cwd(), "data", "store.json");
let cache = null;

const load = () => {
  if (!cache) {
    try {
      cache = JSON.parse(fs.readFileSync(FILE, "utf8"));
    } catch {
      cache = {};
    }
  }
  return cache;
};

const persist = () => {
  try {
    fs.mkdirSync(path.dirname(FILE), { recursive: true });
    fs.writeFileSync(FILE, JSON.stringify(load(), null, 2));
  } catch {}
};

const storeFor = (key) => {
  const all = load();
  if (!all[key]) all[key] = [];
  return all[key];
};

const isDb = () => mongoose.connection.readyState === 1;

const flagCol = () => mongoose.connection.db.collection("seedflags");
const isSeeded = async (key) => !!(await flagCol().findOne({ _id: `__seeded__:${key}` }));
const markSeeded = (key) => flagCol().updateOne({ _id: `__seeded__:${key}` }, { $set: { done: true } }, { upsert: true });

const sortDocs = (docs) =>
  docs.slice().sort((a, b) => (a.order ?? 0) - (b.order ?? 0) || new Date(b.createdAt) - new Date(a.createdAt));

export const listItems = async (Model, memoryKey, seed = []) => {
  if (isDb()) {
    const docs = await Model.find().sort({ order: 1, createdAt: -1 });
    const seedKey = `__seeded__:${memoryKey}`;
    if (docs.length === 0 && seed.length && !(await isSeeded(memoryKey))) {
      await Model.insertMany(seed.map((item, i) => ({ ...item, order: item.order ?? i })));
      await markSeeded(memoryKey);
      return Model.find().sort({ order: 1, createdAt: -1 });
    }
    if (docs.length && !(await isSeeded(memoryKey))) await markSeeded(memoryKey);
    return docs;
  }
  const store = storeFor(memoryKey);
  const all = load();
  const seedFlag = `__seeded__:${memoryKey}`;
  if (store.length === 0) {
    if (seed.length && !all[seedFlag]) {
      seed.forEach((item, i) => store.unshift({ _id: new mongoose.Types.ObjectId(), ...item, order: item.order ?? i, createdAt: new Date(), updatedAt: new Date() }));
      all[seedFlag] = true;
      persist();
    }
  } else if (!all[seedFlag]) {
    all[seedFlag] = true;
    persist();
  }
  return sortDocs(store);
};

export const createItem = async (Model, memoryKey, data) => {
  if (isDb()) return Model.create(data);
  const store = storeFor(memoryKey);
  const doc = { _id: new mongoose.Types.ObjectId(), ...data, createdAt: new Date(), updatedAt: new Date() };
  store.unshift(doc);
  persist();
  return doc;
};

export const updateItem = async (Model, memoryKey, id, data) => {
  if (isDb()) return Model.findByIdAndUpdate(id, data, { new: true });
  const store = storeFor(memoryKey);
  const idx = store.findIndex((d) => String(d._id) === id);
  if (idx === -1) return null;
  store[idx] = { ...store[idx], ...data, updatedAt: new Date() };
  persist();
  return store[idx];
};

export const deleteItem = async (Model, memoryKey, id) => {
  if (isDb()) return Model.findByIdAndDelete(id);
  const store = storeFor(memoryKey);
  const idx = store.findIndex((d) => String(d._id) === id);
  if (idx === -1) return null;
  const removed = store.splice(idx, 1)[0];
  persist();
  return removed;
};
