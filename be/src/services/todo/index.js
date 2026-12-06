import { Todo } from "../../models/todo/index.js";
import { assert } from "../../utils/errors.js";

export function todoService() {
  return {
    async create(req) {
      const { title, description, status } = req.body;

      return Todo.create({
        title,
        description,
        status,
        user: req.user._id,
      });
    },

    async getAll(req) {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 20;

      const filter = { user: req.user._id };

      if (req.query.status) {
        filter.status = req.query.status;
      }

      const [todos, total] = await Promise.all([
        Todo.find(filter)
          .sort({ createdAt: -1 })
          .skip((page - 1) * limit)
          .limit(limit),

        Todo.countDocuments(filter),
      ]);

      return {
        todos,
        total,
        page,
        pages: Math.ceil(total / limit),
      };
    },

    async getById(req) {
      const todo = await Todo.findOne({
        _id: req.params.id,
        user: req.user._id,
      });

      assert(todo, 404, "Todo not found");

      return todo;
    },

    async update(req) {
      const allowed = ["title", "description", "status"];

      const updates = Object.fromEntries(
        Object.entries(req.body).filter(([key]) =>
          allowed.includes(key),
        ),
      );

      assert(
        Object.keys(updates).length > 0,
        422,
        "Provide at least one field to update",
      );

      const todo = await Todo.findOneAndUpdate(
        {
          _id: req.params.id,
          user: req.user._id,
        },
        { $set: updates },
        {
          new: true,
          runValidators: true,
        },
      );

      assert(todo, 404, "Todo not found");

      return todo;
    },

    async delete(req) {
      const todo = await Todo.findOneAndDelete({
        _id: req.params.id,
        user: req.user._id,
      });

      assert(todo, 404, "Todo not found");

      return { message: "Todo deleted successfully" };
    },
  };
}
