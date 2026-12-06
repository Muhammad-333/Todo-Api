
import { Router } from "express";

import { roles } from "../../middleware/auth.js";
import { validate, id, pageRules } from "../../validators/index.js";
import { respond } from "../../controllers/http.js";
import { adminService } from "../../services/admin/index.js";

export function adminRoutes() {
  const router = Router();
  const admin = adminService();

  router.use(roles("admin"));

  router.get(
    "/users",
    validate(pageRules),
    respond((req) => admin.getAllUsers(req)),
  );

  router.patch(
    "/users/:id/activate",
    validate([id()]),
    respond((req) => admin.activateUser(req)),
  );

  router.patch(
    "/users/:id/deactivate",
    validate([id()]),
    respond((req) => admin.deactivateUser(req)),
  );

  return router;
}
