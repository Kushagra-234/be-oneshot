import { User } from "../models/user_model.js";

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

    const user = await User.create({
      userName,
      email: email.toLowerCase(),
      password,
    });

    return res
      .status(201)
      .json({ message: "user registered successfully", user });
  } catch (e) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

const updateUser = async (req, res) => {
  // pehle to ye pta krna pdega na ki kya change hua hai

  const { id } = req.params;

  const { userName, email, password } = req.body;

  const existing = await User.findById(id);

  if (!existing) {
    return res.status(400).json({ message: "no user exists" });
  }

  const updated = {};
  if (userName) updated.userName = userName;
  if (email) updated.email = email;
  if (password) updated.password = password;

  const updatedUser = await User.findByIdAndUpdate(
    id,
    { $set: updated },
    { new: true },
  );
};

export { registerUser, updateUser };
