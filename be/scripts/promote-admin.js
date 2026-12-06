import mongoose from "mongoose";
import { loadEnv } from "../src/config/env.js";
import { User } from "../src/models/user/index.js";

const email = process.argv[2]?.trim().toLowerCase();

if (!email) {
  throw new Error("Provide a registered email address.");
}

try {
  await mongoose.connect(loadEnv().mongoUri);

  const user = await User.findOne({ email });

  if (!user) {
    console.log("User not found.");
  } else if (!user.verified) {
    console.log("User is not verified.");
  } else if (user.role === "admin") {
    console.log("User is already an admin.");
  } else {
    user.role = "admin";
    await user.save();

    console.log("Successfully promoted to admin!");
    console.log("Email:", user.email);
    console.log("Role:", user.role);
  }
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}