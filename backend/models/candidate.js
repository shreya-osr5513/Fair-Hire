import mongoose from "mongoose";

const candidateSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      required: true,
      trim: true,
    },

    answers: {
      type: [String],
      required: true,
    },

    // 🔥 NEW: Resume text (parsed from PDF)
    resumeText: {
      type: String,
      default: "",
    },

    // 🔥 NEW: Anonymous ID (bias-free evaluation)
    anonId: {
      type: String,
      unique: true,
    },

    // 🔥 OPTIONAL (future use)
    status: {
      type: String,
      enum: ["Pending", "Evaluated"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Candidate", candidateSchema);