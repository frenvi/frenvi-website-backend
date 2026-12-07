import { Router } from "express";
import {
  listBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
  listTutorials,
  createTutorial,
  updateTutorial,
  deleteTutorial,
  listFeatures,
  createFeature,
  updateFeature,
  deleteFeature,
  listCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  listTeamMembers,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
} from "../controllers/cmsController.js";
import { adminLogin, requireAdmin } from "../middleware/adminAuth.js";

const router = Router();

router.post("/admin/login", adminLogin);
router.use((req, res, next) => (req.method === "GET" ? next() : requireAdmin(req, res, next)));

router.get("/blogs", listBlogs);
router.post("/blogs", createBlog);
router.put("/blogs/:id", updateBlog);
router.delete("/blogs/:id", deleteBlog);

router.get("/tutorials", listTutorials);
router.post("/tutorials", createTutorial);
router.put("/tutorials/:id", updateTutorial);
router.delete("/tutorials/:id", deleteTutorial);

router.get("/features", listFeatures);
router.post("/features", createFeature);
router.put("/features/:id", updateFeature);
router.delete("/features/:id", deleteFeature);

router.get("/team-members", listTeamMembers);
router.post("/team-members", createTeamMember);
router.put("/team-members/:id", updateTeamMember);
router.delete("/team-members/:id", deleteTeamMember);

router.get("/categories", listCategories);
router.post("/categories", createCategory);
router.put("/categories/:id", updateCategory);
router.delete("/categories/:id", deleteCategory);

export default router;
