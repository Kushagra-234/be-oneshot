// model is used to interact with mongoDB interface

import mongoose, { Schema } from "mongoose";

const userName = {
  type: String,
  required: true,
};

const email = {
  type: String,
  required: true,
};

const password = {
  type: String,
  required: true,
};

const userSchema = new Schema({
  userName,
  email,
  password,
});

export const User = mongoose.model("User", userSchema);
