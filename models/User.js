import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, "First name is required."],
    minLength: [3, "First name must be at least 3 characters long."],
    maxLength: [30, "First name must not exceed 30 characters."],
    match: [
      /^[A-Za-z]+$/,
      "First name must contain alphabetic characters only.",
    ],
    trim: true,
    lowercase: true,
  },

  lastName: {
    type: String,
    required: [true, "Last name is required."],
    trim: true,
    lowercase: true,
    minLength: [3, "Last name must be at least 3 characters long."],
    maxlength: [15, "Last name muct not exceed 15 characters"],
    match: [/^[A-Za-z]+$/, "Last name muct contain alphabetic chracters only"],
  },

  email: {
    type: String,
    trim: true,
    required: [true, "Email address is required."],
    match: [
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Please enter a valid email address",
    ],
  },

  phone: {
    type: String,
    trim: true,
    required: [true, "Phone number is required."],
    match: [/^[0-9]{10,}$/, "Please enter a valid phone number"],
  },

  password: {
    type: String,
    required: [true, "Password is required"],
    minlength: [8, "Password must be at least 8 chracters"],
    trim: true,
  },
});

export default mongoose.model("User", userSchema);
