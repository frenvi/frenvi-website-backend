import mongoose from "mongoose";
import ContactMessage from "../models/ContactMessage.js";

let useMemory = false;
const memoryStore = [];

export const setMemoryMode = (enabled) => {
  useMemory = enabled;
};

export const createContactMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: "name, email and message are required" });
    }
    if (useMemory || mongoose.connection.readyState !== 1) {
      const contact = {
        _id: new mongoose.Types.ObjectId(),
        name,
        email,
        message,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      memoryStore.unshift(contact);
      return res.status(201).json(contact);
    }
    const contact = await ContactMessage.create({ name, email, message });
    res.status(201).json(contact);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getContactMessages = async (req, res) => {
  try {
    if (useMemory || mongoose.connection.readyState !== 1) {
      return res.json(memoryStore);
    }
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
