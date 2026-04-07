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
  },
  { timestamps: true }
);

export default mongoose.model("Candidate", candidateSchema);