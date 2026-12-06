import { Router } from "express";

import { authenticate } from "../../middleware/auth.js";
import { rateLimit } from "../../middleware/errors.js";
import {
  validate,
  signupRules,
  verifyRules,
  resendRules,
  credentials,
  forgotPasswordRules,
  resetPasswordRules,
} from "../../validators/index.js";

import { respond } from "../../controllers/http.js";
import { authService } from "../../services/auth/index.js";

export function authRoutes(dependencies) {
  const router = Router();

  const auth = authenticate(dependencies.config);
  const account = authService(dependencies);
  const authLimit = rateLimit();

  router.post(
    "/signup",
    authLimit,
    validate(signupRules),
    respond((req) => account.signup(req.body), 201),
  );

  router.post(
    "/verify",
    authLimit,
    validate(verifyRules),
    respond((req) => account.verify(req.body)),
  );

  router.post(
    "/resend",
    authLimit,
    validate(resendRules),
    respond((req) => account.resend(req.body)),
  );

  router.post(
    "/login",
    authLimit,
    validate(credentials),
    respond((req) => account.login(req.body)),
  );

  router.post(
    "/forgot-password",
    authLimit,
    validate(forgotPasswordRules),
    respond((req) => account.forgotPassword(req.body)),
  );

  router.post(
    "/reset-password",
    authLimit,
    validate(resetPasswordRules),
    respond((req) => account.resetPassword(req.body)),
  );

  router.post(
    "/logout",
    auth,
    respond(() => ({
      message: "Delete the client token. Issued bearer tokens are not revoked.",
    })),
  );

  return router;
}
