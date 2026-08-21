import mongoose, { Document, Schema, model } from "mongoose";
import bcrypt from "bcrypt";
import env from "../config/env";

export interface IUser extends Document {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: "manager" | "admin" | "worker";
  refreshToken: string;
}

const userSchema: Schema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: { type: String, required: true, unique: true },
    role: {
      type: String,
      enum: ["worker", "manager", "admin"],
      required: true,
      unique: true,
    },
    refreshToken: { type: String, default: "" },
  },
  {
    timestamps: true,
  },
);

userSchema.pre("save", async function () {
  const salt = env.SALT_ROUNDS as number;

  if (!salt) throw new Error("SALT_ROUNDS is missing");

  if (!this.isModified("password")) return;

  try {
    this.password = await bcrypt.hash(this.password as string, salt);
  } catch (error) {
    console.error(error);
    throw error;
  }
});

export default model("Users", userSchema);
