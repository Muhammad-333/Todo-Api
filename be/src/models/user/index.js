import mongoose from "mongoose";

const { Schema, model } = mongoose;

const userSchema = new Schema(
  {
    name: { type: String, required: true, maxlength: 80 },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ["user", "moderator", "admin"], default: "user" },
    city: { type: String, maxlength: 80, default: "" },
    phone: { type: String, maxlength: 20, default: "" },
    active: { type: Boolean, default: true },
    verified: { type: Boolean, default: false },
    otpHash: { type: String, select: false },
    otpExpires: Date,
    otpAttempts: { type: Number, default: 0 },
    otpSent: Date,
    resetOtpHash: {type: String,select: false},
    resetOtpExpires: Date,
    resetOtpAttempts: {type: Number,default: 0},
    resetOtpSent: Date,
  },
  { timestamps: true },
);

export const User = model("User", userSchema);
