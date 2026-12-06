import { Router } from "express";

import { validate, id, todoCreateRules, todoUpdateRules } from "../../validators/index.js";
import { respond } from "../../controllers/http.js";
import { todoService } from "../../services/todo/index.js";

export function todoRoutes() {
  const router = Router();
  const todos = todoService();

  router.post(
    "/",
    validate(todoCreateRules),
    respond((req) => todos.create(req), 201),
  );

  router.get(
    "/",
    respond((req) => todos.getAll(req)),
  );

  router.get(
    "/:id",
    validate([id()]),
    respond((req) => todos.getById(req)),
  );

  router.patch(
    "/:id",
    validate([id(), ...todoUpdateRules]),
    respond((req) => todos.update(req)),
  );

  router.delete(
    "/:id",
    validate([id()]),
    respond((req) => todos.delete(req)),
  );

  return router;
}
