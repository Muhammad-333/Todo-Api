
import { Router } from "express";

import { authenticate } from "../middleware/auth.js";

import { authRoutes } from "./auth/index.js";
import { todoRoutes } from "./todo/index.js";
import { userRoutes } from "./user/index.js";
import { adminRoutes } from "./admin/index.js";

export function routes(dependencies) {
  const router = Router();

  const auth = authenticate(dependencies.config);

  router.use("/auth", authRoutes(dependencies));

  router.use("/todos", auth, todoRoutes());

  router.use("/users", auth, userRoutes());

  router.use("/admin", auth, adminRoutes());

  return router;
}
