import { User } from "../models/user_model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const registerUser = async (req, res) => {
  // for registering user we need different things
  // validation ki wo banda hai bhi ya nhi sahi
  // for register kro
  try {
    const { userName, email, password } = req.body;

    if (!userName || !email || !password) {
      return res.status(400).json({ message: "All fields are necessary" });
    }

    const existing = await User.findOne({ email: email.toLowerCase() });

    if (existing) {
      return res.status(400).json({ message: "User Already exists" });
    }

    const hashedPass = await bcrypt.hash(password, 12);

    const user = await User.create({
      userName,
      email: email.toLowerCase(),
      password: hashedPass,
    });

    return res.status(201).json({
      message: "user registered successfully",
      user: {
        id: user._id,
        userName: user.userName,
        email: user.email,
      },
    });
  } catch (e) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

const updateUser = async (req, res) => {
  // pehle to ye pta krna pdega na ki kya change hua hai
  try {
    const { id } = req.params;

    const { userName, email, password } = req.body;

    const existing = await User.findById(id);

    if (!existing) {
      return res.status(400).json({ message: "no user exists" });
    }

    const updated = {};
    if (userName) updated.userName = userName;
    if (email) updated.email = email;
    if (password) updated.password = await bcrypt.hash(password, 12);

    if (Object.keys(updated).length === 0) {
      return res.status(400).json({ message: "no fields provided for update" });
    }

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { $set: updated },
      { new: true },
    ).select("-password");

    return res.status(200).json({ message: "user updated successfully", user });
  } catch (e) {
    return res.status(500).json({ message: "Internal server Error" });
  }
};

const logUserIn = async (req, res) => {
  try {
    const { userName, password } = req.body;

    // now we need to match the password also that if it is same in db as that of user

    const user = await User.findOne({ userName });

    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id, userName: user.userName },

      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      },
    );

    return res
      .status(200)
      .json({ message: "user logged in successfully" }, token);
  } catch (e) {
    return res.status(500).json({ message: "Internal server Error" });
  }
};

export { registerUser, updateUser, logUserIn };
