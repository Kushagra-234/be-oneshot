import { Router } from "express";
import {
  registerUser,
  updateUser,
  logUserIn,
} from "../controllers/user_controller.js";

const router = Router();

router.route("/register").post(registerUser);
router.route("/:id").patch(updateUser);
router.route("/login").patch(logUserIn);

export default router;
