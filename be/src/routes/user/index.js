import { Router } from "express";

import { validate, profileUpdateRules, changePasswordRules } from "../../validators/index.js";
import { respond } from "../../controllers/http.js";
import { userService } from "../../services/user/index.js";

export function userRoutes() {
  const router = Router();
  const users = userService();

  router.get(
    "/me",
    respond((req) => users.getProfile(req)),
  );

  router.patch(
    "/me",
    validate(profileUpdateRules),
    respond((req) => users.updateProfile(req)),
  );

  router.patch(
    "/me/password",
    validate(changePasswordRules),
    respond((req) => users.changePassword(req)),
  );

  return router;
}
