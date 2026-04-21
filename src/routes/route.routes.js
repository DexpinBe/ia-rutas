import { Router } from "express";

import {
  createRoute,
  generateRoute,
  listRoutes,
} from "../controllers/route.controller.js";

const router = Router();

router.get("/", listRoutes);
router.post("/", createRoute);
router.post("/generate", generateRoute);

export default router;
