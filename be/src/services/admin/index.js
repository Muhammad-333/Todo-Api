
import { User } from "../../models/user/index.js";
import { assert, publicUser } from "../../utils/errors.js";

export function adminService() {
  return {
    async getAllUsers(req) {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 20;

      const [users, total] = await Promise.all([
        User.find()
          .sort({ createdAt: -1 })
          .skip((page - 1) * limit)
          .limit(limit),

        User.countDocuments(),
      ]);

      return {
        users: users.map(publicUser),
        total,
        page,
        pages: Math.ceil(total / limit),
      };
    },

    async activateUser(req) {
      const user = await User.findByIdAndUpdate(
        req.params.id,
        { $set: { active: true } },
        {
          new: true,
          runValidators: true,
        },
      );

      assert(user, 404, "User not found");

      return {
        message: "User activated successfully",
        user: publicUser(user),
      };
    },

    async deactivateUser(req) {
      assert(
        req.params.id !== req.user.id,
        400,
        "You cannot deactivate your own admin account",
      );

      const user = await User.findByIdAndUpdate(
        req.params.id,
        { $set: { active: false } },
        {
          new: true,
          runValidators: true,
        },
      );

      assert(user, 404, "User not found");

      return {
        message: "User deactivated successfully",
        user: publicUser(user),
      };
    },
  };
}
