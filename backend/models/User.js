import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, match: [/^\S+@\S+\.\S+$/, "Invalid email"] },
    phone: { type: String, required: true },
    school: { type: Number, default: null },
    password: { type: String, required: true },
    role: {
    type: String,
    enum: ["student", "teacher", "admin"],
    default: "student"
}

  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
