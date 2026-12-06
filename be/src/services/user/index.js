import bcrypt from "bcrypt";

import { User } from "../../models/user/index.js";
import { assert, publicUser } from "../../utils/errors.js";

export function userService() {
  return {
    async getProfile(req) {
      return publicUser(req.user);
    },

    async updateProfile(req) {
      const allowed = ["name", "city", "phone"];

      const updates = Object.fromEntries(
        Object.entries(req.body).filter(([key]) =>
          allowed.includes(key),
        ),
      );

      assert(
        Object.keys(updates).length > 0,
        422,
        "Provide at least one profile field to update",
      );

      const user = await User.findByIdAndUpdate(
        req.user._id,
        { $set: updates },
        {
          new: true,
          runValidators: true,
        },
      );

      assert(user, 404, "User not found");

      return publicUser(user);
    },

    async changePassword(req) {
      const { currentPassword, newPassword } = req.body;

      const user = await User.findById(req.user._id).select("+password");

      assert(user, 404, "User not found");

      const matched = await bcrypt.compare(
        currentPassword,
        user.password,
      );

      assert(matched, 400, "Current password is incorrect");

      const samePassword = await bcrypt.compare(
        newPassword,
        user.password,
      );

      assert(!samePassword, 400, "New password must be different");

      user.password = await bcrypt.hash(newPassword, 12);
      await user.save();

      return { message: "Password changed successfully" };
    },
  };
}
