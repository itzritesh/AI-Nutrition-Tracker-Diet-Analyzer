import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    goal: {
      type: String,
      enum: ["Weight Loss", "Muscle Gain", "General Health"],
      default: "General Health",
    },

    calorieGoal: {
      type: Number,
      default: 2000,
    },

    proteinGoal: {
      type: Number,
      default: 100,
    },

    carbsGoal: {
      type: Number,
      default: 250,
    },

    fatGoal: {
      type: Number,
      default: 70,
    },
    dietType: {
  type: String,
  default: "Veg"
},

allergies: {
  type: String,
  default: "None"
},
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("User", userSchema);